const axios = require("axios");

class SalesforceService {
  constructor() {
    this.accessToken = process.env.SALESFORCE_ACCESS_TOKEN;
    this.instanceUrl = process.env.SALESFORCE_INSTANCE_URL;
    this.apiVersion = process.env.SALESFORCE_API_VERSION;
    this.baseUrl = `${this.instanceUrl}/services/data/${this.apiVersion}`;
  }

  async query(soql) {
    try {
      const response = await fetch(`${this.baseUrl}/queryAll?q=${soql}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      return result.records || [];
    } catch (error) {
      console.error("Salesforce query error:", error.message);
      throw error;
    }
  }

  async fetchDeals(limit = 200) {
    const soql = `SELECT+Id, Name, Description, StageName, CloseDate, Amount, ExpectedRevenue, Probability, OwnerId, ForecastCategory, AccountId, ContactId, Type, LeadSource,IsClosed, IsWon+FROM+Opportunity+WHERE+IsDeleted=false+LIMIT+${limit}`;
    return this.query(soql);
  }

  async fetchClients(limit = 200) {
    const soql = `SELECT+Id, Name, Website, Industry, NumberOfEmployees, AnnualRevenue, BillingStreet, BillingCity, BillingState, BillingPostalCode, BillingCountry, Phone, Type, OwnerId+FROM+Account+WHERE+IsDeleted=false+LIMIT+${limit}`;
    return this.query(soql);
  }

  async fetchContacts(limit = 200) {
    const soql = `SELECT+Id, FirstName, LastName, Email, Phone, Title, MailingStreet, MailingCity, MailingState, MailingPostalCode, MailingCountry, AccountId, OwnerId, Department, LeadSource+FROM+Contact+WHERE+IsDeleted=false+LIMIT+${limit}`;
    return this.query(soql);
  }

  async fetchProducts(limit = 200) {
    const soql = `SELECT+Id, Name, Description, ProductCode, Family, IsActive+FROM+Product2+WHERE+IsDeleted=false+LIMIT+${limit}`;
    return this.query(soql);
  }

  async fetchLineItems(limit = 200) {
    const soql = `SELECT+Id, Name, Description, OpportunityId, Product2Id, ProductCode, Quantity, UnitPrice, ListPrice, TotalPrice, ServiceDate+FROM+OpportunityLineItem+WHERE+IsDeleted=false+LIMIT+${limit}`;
    return this.query(soql);
  }
}

module.exports = SalesforceService;
