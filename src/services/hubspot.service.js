const axios = require("axios");

class HubSpotService {
  constructor() {
    this.accessToken = process.env.HUBSPOT_ACCESS_TOKEN;
    this.baseUrl = process.env.HUBSPOT_API_BASE_URL || "https://api.hubapi.com";
  }

  async request(endpoint, params = {}) {
    try {
      const response = await axios.get(`${this.baseUrl}${endpoint}`, {
        params,
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "Content-Type": "application/json",
        },
      });
      return response.data.results || [];
    } catch (error) {
      console.error(`HubSpot API error (${endpoint}):`, error.message);
      throw error;
    }
  }

  async fetchDeals(limit = 100) {
    const properties = [
      "dealname",
      "dealstage",
      "closedate",
      "amount",
      "hs_deal_stage_probability",
      "hubspot_owner_id",
      "hs_manual_forecast_category",
      "pipeline",
      "hs_forecast_amount",
      "description",
      "dealtype",
      "hs_analytics_source",
    ];

    return this.request("/crm/v3/objects/deals", {
      limit,
      properties: properties.join(","),
      associations: "companies,contacts",
    });
  }

  async fetchClients(limit = 100) {
    const properties = [
      "name",
      "domain",
      "industry",
      "numberofemployees",
      "annualrevenue",
      "address",
      "city",
      "state",
      "zip",
      "country",
      "phone",
      "website",
    ];

    return this.request("/crm/v3/objects/companies", {
      limit,
      archived: false,
      properties: properties.join(","),
      associations: "contacts",
    });
  }

  async fetchContacts(limit = 100) {
    const properties = [
      "firstname",
      "lastname",
      "email",
      "phone",
      "mobilephone",
      "jobtitle",
      "address",
      "city",
      "state",
      "zip",
      "country",
      "company",
      "lifecyclestage",
      "hubspot_owner_id",
    ];

    return this.request("/crm/v3/objects/contacts", {
      limit,
      archived: false,
      properties: properties.join(","),
      associations: "companies",
    });
  }

  async fetchProducts(limit = 100) {
    const properties = [
      "name",
      "description",
      "hs_product_type",
      "hs_sku",
      "price",
      "hs_cost_of_goods_sold",
      "hs_pricing_model",
      "hs_status",
    ];

    return this.request("/crm/v3/objects/products", {
      limit,
      archived: false,
      properties: properties.join(","),
      associations: "deals",
    });
  }

  async fetchLineItems(limit = 100) {
    const properties = [
      "name",
      "description",
      "hs_product_id",
      "quantity",
      "hs_effective_unit_price",
      "price",
      "amount",
      "hs_sku",
      "hs_discount_percentage",
      "hs_total_discount",
      "hs_margin",
      "hs_acv",
      "hs_tcv",
      "hs_recurring_billing_period",
    ];

    return this.request("/crm/v3/objects/line_items", {
      limit,
      archived: false,
      properties: properties.join(","),
      associations: "deals",
    });
  }
}

module.exports = HubSpotService;
