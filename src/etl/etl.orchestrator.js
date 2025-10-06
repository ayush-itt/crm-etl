const SalesforceService = require("../services/salesforce.service");
const HubSpotService = require("../services/hubspot.service");
const SalesforceTransformer = require("../transformers/salesforce.transformer");
const HubSpotTransformer = require("../transformers/hubspot.transformer");
const BaseRepository = require("../repositories/base.repository");
const pool = require("../config/database");

const dealsRepo = new BaseRepository(pool, "deals");
const clientsRepo = new BaseRepository(pool, "clients");
const contactsRepo = new BaseRepository(pool, "contacts");
const productsRepo = new BaseRepository(pool, "products");
const lineItemsRepo = new BaseRepository(pool, "line_items");

class ETLOrchestrator {
  constructor() {
    this.sfService = new SalesforceService();
    this.hsService = new HubSpotService();
  }

  async syncSalesforce() {
    console.log("🔄 Syncing Salesforce data...");
    const [deals, clients, contacts, products, lineItems] = await Promise.all([
      this.sfService.fetchDeals(),
      this.sfService.fetchClients(),
      this.sfService.fetchContacts(),
      this.sfService.fetchProducts(),
      this.sfService.fetchLineItems(),
    ]);

    await dealsRepo.upsertBatch(deals.map(SalesforceTransformer.transformDeal));
    await clientsRepo.upsertBatch(
      clients.map(SalesforceTransformer.transformClient)
    );
    await contactsRepo.upsertBatch(
      contacts.map(SalesforceTransformer.transformContact)
    );
    await productsRepo.upsertBatch(
      products.map(SalesforceTransformer.transformProduct)
    );
    await lineItemsRepo.upsertBatch(
      lineItems.map(SalesforceTransformer.transformLineItem)
    );

    console.log("✅ Salesforce sync complete");
  }

  async syncHubSpot() {
    console.log("🔄 Syncing HubSpot data...");
    const [deals, clients, contacts, products, lineItems] = await Promise.all([
      this.hsService.fetchDeals(),
      this.hsService.fetchClients(),
      this.hsService.fetchContacts(),
      this.hsService.fetchProducts(),
      this.hsService.fetchLineItems(),
    ]);

    await dealsRepo.upsertBatch(deals.map(HubSpotTransformer.transformDeal));
    await clientsRepo.upsertBatch(
      clients.map(HubSpotTransformer.transformClient)
    );
    await contactsRepo.upsertBatch(
      contacts.map(HubSpotTransformer.transformContact)
    );
    await productsRepo.upsertBatch(
      products.map(HubSpotTransformer.transformProduct)
    );
    await lineItemsRepo.upsertBatch(
      lineItems.map(HubSpotTransformer.transformLineItem)
    );

    console.log("✅ HubSpot sync complete");
  }

  async runFullSync() {
    try {
      await this.syncSalesforce();
      await this.syncHubSpot();
    } catch (error) {
      console.error("❌ ETL Sync failed:", error.message);
    }
  }
}

module.exports = ETLOrchestrator;
