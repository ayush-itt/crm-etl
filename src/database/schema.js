const createTablesSQL = `
-- Create enum type
DO $$ BEGIN
  CREATE TYPE crm_source_enum AS ENUM ('salesforce_crm', 'hubspot_crm', 'impactwon');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Deals table
CREATE TABLE IF NOT EXISTS deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_deal_id VARCHAR(255) NOT NULL,
  source crm_source_enum NOT NULL DEFAULT 'impactwon',
  name VARCHAR(255) NOT NULL,
  stage VARCHAR(255) NOT NULL,
  description TEXT,
  close_date DATE,
  amount DECIMAL(15,2),
  expected_revenue DECIMAL(15,2),
  probability DECIMAL(5,2),
  owner_id VARCHAR(255),
  territory VARCHAR(255),
  forecast_category VARCHAR(100),
  crm_client_id VARCHAR(255),
  crm_primary_contact_id VARCHAR(255),
  additional_info JSONB,
  is_active BOOLEAN DEFAULT true,
  is_closed BOOLEAN DEFAULT false,
  is_won BOOLEAN DEFAULT false,
  synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT deals_unique_crm_id UNIQUE (crm_deal_id, source)
);

CREATE INDEX IF NOT EXISTS idx_deals_source ON deals(source);
CREATE INDEX IF NOT EXISTS idx_deals_client_crm_id ON deals(crm_client_id);
CREATE INDEX IF NOT EXISTS idx_deals_stage ON deals(stage);

-- Clients table
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_client_id VARCHAR(255) NOT NULL,
  source crm_source_enum NOT NULL DEFAULT 'impactwon',
  name VARCHAR(255) NOT NULL,
  domain VARCHAR(255),
  industry VARCHAR(255),
  number_of_employees INTEGER,
  annual_revenue DECIMAL(15,2),
  billing_street VARCHAR(500),
  billing_city VARCHAR(255),
  billing_state VARCHAR(255),
  billing_postal_code VARCHAR(50),
  billing_country VARCHAR(255),
  phone VARCHAR(50),
  website VARCHAR(500),
  additional_info JSONB,
  is_active BOOLEAN DEFAULT true,
  synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT clients_unique_crm_id UNIQUE (crm_client_id, source)
);

CREATE INDEX IF NOT EXISTS idx_clients_source ON clients(source);
CREATE INDEX IF NOT EXISTS idx_clients_domain ON clients(domain);
CREATE INDEX IF NOT EXISTS idx_clients_name ON clients(name);

-- Contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_contact_id VARCHAR(255) NOT NULL,
  source crm_source_enum NOT NULL DEFAULT 'impactwon',
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  title VARCHAR(255),
  mailing_street VARCHAR(500),
  mailing_city VARCHAR(255),
  mailing_state VARCHAR(255),
  mailing_postal_code VARCHAR(50),
  mailing_country VARCHAR(255),
  crm_client_id VARCHAR(255),
  additional_info JSONB,
  is_active BOOLEAN DEFAULT true,
  synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT contacts_unique_crm_id UNIQUE (crm_contact_id, source)
);

CREATE INDEX IF NOT EXISTS idx_contacts_source ON contacts(source);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_client_crm_id ON contacts(crm_client_id);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_product_id VARCHAR(255) NOT NULL,
  source crm_source_enum NOT NULL DEFAULT 'impactwon',
  name VARCHAR(255) NOT NULL,
  description TEXT,
  product_family VARCHAR(255),
  additional_info JSONB,
  synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT products_unique_crm_id UNIQUE (crm_product_id, source)
);

CREATE INDEX IF NOT EXISTS idx_products_source ON products(source);

-- Line items table
CREATE TABLE IF NOT EXISTS line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_line_item_id VARCHAR(255) NOT NULL,
  source crm_source_enum NOT NULL DEFAULT 'impactwon',
  name VARCHAR(255),
  crm_product_id VARCHAR(255),
  crm_deal_id VARCHAR(255),
  quantity DECIMAL(15,4),
  unit_price DECIMAL(15,2),
  list_price DECIMAL(15,2),
  total_price DECIMAL(15,2),
  description TEXT,
  additional_info JSONB,
  is_active BOOLEAN DEFAULT true,
  synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT line_items_unique_crm_id UNIQUE (crm_line_item_id, source)
);

CREATE INDEX IF NOT EXISTS idx_line_items_source ON line_items(source);
CREATE INDEX IF NOT EXISTS idx_line_items_deal_crm_id ON line_items(crm_deal_id);
CREATE INDEX IF NOT EXISTS idx_line_items_product_crm_id ON line_items(crm_product_id);

-- Junction tables
CREATE TABLE IF NOT EXISTS crm_deal_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_deal_id VARCHAR(255) NOT NULL,
  crm_contact_id VARCHAR(255) NOT NULL,
  crm_role VARCHAR(100),
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT deal_contacts_unique UNIQUE (crm_deal_id, crm_contact_id)
);

CREATE INDEX IF NOT EXISTS idx_deal_contacts_deal ON crm_deal_contacts(crm_deal_id);
CREATE INDEX IF NOT EXISTS idx_deal_contacts_contact ON crm_deal_contacts(crm_contact_id);

CREATE TABLE IF NOT EXISTS crm_client_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crm_client_id VARCHAR(255) NOT NULL,
  crm_contact_id VARCHAR(255) NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT client_contacts_unique UNIQUE (crm_client_id, crm_contact_id)
);

CREATE INDEX IF NOT EXISTS idx_client_contacts_client ON crm_client_contacts(crm_client_id);
CREATE INDEX IF NOT EXISTS idx_client_contacts_contact ON crm_client_contacts(crm_contact_id);
`;

async function initializeDatabase(pool) {
  const client = await pool.connect();
  try {
    console.log("Initializing database schema...");
    await client.query(createTablesSQL);
    console.log("Database schema initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  } finally {
    client.release();
  }
}

module.exports = { initializeDatabase };
