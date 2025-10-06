class BaseRepository {
  constructor(pool, tableName) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async upsert(data) {
    const client = await this.pool.connect();
    try {
      const columns = Object.keys(data);
      const values = Object.values(data);
      const placeholders = values.map((_, i) => `$${i + 1}`);

      const updateColumns = columns
        .filter(
          (col) =>
            ![
              "crm_deal_id",
              "crm_client_id",
              "crm_contact_id",
              "crm_product_id",
              "crm_line_item_id",
              "source",
            ].includes(col)
        )
        .map((col) => `${col} = EXCLUDED.${col}`)
        .join(", ");

      const conflictColumns =
        this.tableName === "deals"
          ? "crm_deal_id, source"
          : this.tableName === "clients"
          ? "crm_client_id, source"
          : this.tableName === "contacts"
          ? "crm_contact_id, source"
          : this.tableName === "products"
          ? "crm_product_id, source"
          : "crm_line_item_id, source";

      const query = `
        INSERT INTO ${this.tableName} (${columns.join(", ")})
        VALUES (${placeholders.join(", ")})
        ON CONFLICT (${conflictColumns})
        DO UPDATE SET ${updateColumns}, updated_at = CURRENT_TIMESTAMP
        RETURNING id
      `;

      const result = await client.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error(`Error upserting ${this.tableName}:`, error.message);
      throw error;
    } finally {
      client.release();
    }
  }

  async upsertBatch(dataArray) {
    const results = [];
    for (const data of dataArray) {
      try {
        const result = await this.upsert(data);
        results.push(result);
      } catch (error) {
        console.error(`Failed to upsert record:`, error.message);
      }
    }
    return results;
  }

  async upsertJunction(tableName, data) {
    const client = await this.pool.connect();
    try {
      const columns = Object.keys(data);
      const values = Object.values(data);
      const placeholders = values.map((_, i) => `$${i + 1}`);

      const conflictColumns =
        tableName === "crm_deal_contacts"
          ? "crm_deal_id, crm_contact_id"
          : "crm_client_id, crm_contact_id";

      const updateColumns = columns
        .filter(
          (col) =>
            !["crm_deal_id", "crm_contact_id", "crm_client_id"].includes(col)
        )
        .map((col) => `${col} = EXCLUDED.${col}`)
        .join(", ");

      const query = `
        INSERT INTO ${tableName} (${columns.join(", ")})
        VALUES (${placeholders.join(", ")})
        ON CONFLICT (${conflictColumns})
        DO UPDATE SET ${updateColumns}, updated_at = CURRENT_TIMESTAMP
        RETURNING id
      `;

      const result = await client.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error(`Error upserting junction ${tableName}:`, error.message);
      throw error;
    } finally {
      client.release();
    }
  }
}

module.exports = BaseRepository;
