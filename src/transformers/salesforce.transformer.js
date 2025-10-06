class SalesforceTransformer {
  static transformDeal(sfDeal) {
    const requiredFields = {
      crm_deal_id: sfDeal.Id,
      source: "salesforce_crm",
      name: sfDeal.Name,
      stage: sfDeal.StageName,
      description: sfDeal.Description,
      close_date: sfDeal.CloseDate,
      amount: sfDeal.Amount,
      expected_revenue: sfDeal.ExpectedRevenue,
      probability: sfDeal.Probability,
      owner_id: sfDeal.OwnerId,
      territory: sfDeal.Territory2Id,
      forecast_category: sfDeal.ForecastCategory,
      crm_client_id: sfDeal.AccountId,
      crm_primary_contact_id: sfDeal.ContactId,
      is_closed: sfDeal.IsClosed || false,
      is_won: sfDeal.IsWon || false,
    };

    // All other fields go to additional_info
    const additional_info = {
      Type: sfDeal.Type,
      LeadSource: sfDeal.LeadSource,
    };

    return { ...requiredFields, additional_info };
  }

  static transformClient(sfAccount) {
    const requiredFields = {
      crm_client_id: sfAccount.Id,
      source: "salesforce_crm",
      name: sfAccount.Name,
      domain: sfAccount.Website,
      industry: sfAccount.Industry,
      number_of_employees: sfAccount.NumberOfEmployees,
      annual_revenue: sfAccount.AnnualRevenue,
      billing_street: sfAccount.BillingStreet,
      billing_city: sfAccount.BillingCity,
      billing_state: sfAccount.BillingState,
      billing_postal_code: sfAccount.BillingPostalCode,
      billing_country: sfAccount.BillingCountry,
      phone: sfAccount.Phone,
      website: sfAccount.Website,
    };

    const additional_info = {
      Type: sfAccount.Type,
      OwnerId: sfAccount.OwnerId,
    };

    return { ...requiredFields, additional_info };
  }

  static transformContact(sfContact) {
    const requiredFields = {
      crm_contact_id: sfContact.Id,
      source: "salesforce_crm",
      first_name: sfContact.FirstName,
      last_name: sfContact.LastName,
      email: sfContact.Email,
      phone: sfContact.Phone,
      title: sfContact.Title,
      mailing_street: sfContact.MailingStreet,
      mailing_city: sfContact.MailingCity,
      mailing_state: sfContact.MailingState,
      mailing_postal_code: sfContact.MailingPostalCode,
      mailing_country: sfContact.MailingCountry,
      crm_client_id: sfContact.AccountId,
    };

    const additional_info = {
      OwnerId: sfContact.OwnerId,
      Department: sfContact.Department,
      LeadSource: sfContact.LeadSource,
    };

    return { ...requiredFields, additional_info };
  }

  static transformProduct(sfProduct) {
    const requiredFields = {
      crm_product_id: sfProduct.Id,
      source: "salesforce_crm",
      name: sfProduct.Name,
      description: sfProduct.Description,
      product_family: sfProduct.Family,
    };

    const additional_info = {
      ProductCode: sfProduct.ProductCode,
      IsActive: sfProduct.IsActive,
    };

    return { ...requiredFields, additional_info };
  }

  static transformLineItem(sfLineItem) {
    const requiredFields = {
      crm_line_item_id: sfLineItem.Id,
      source: "salesforce_crm",
      name: sfLineItem.Name,
      crm_product_id: sfLineItem.Product2Id,
      crm_deal_id: sfLineItem.OpportunityId,
      quantity: sfLineItem.Quantity,
      unit_price: sfLineItem.UnitPrice,
      list_price: sfLineItem.ListPrice,
      total_price: sfLineItem.TotalPrice,
      description: sfLineItem.Description,
    };

    const additional_info = {
      ProductCode: sfLineItem.ProductCode,
      ServiceDate: sfLineItem.ServiceDate,
    };

    return { ...requiredFields, additional_info };
  }
}

module.exports = SalesforceTransformer;
