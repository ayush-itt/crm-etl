class HubSpotTransformer {
  static transformDeal(hsDeal) {
    const props = hsDeal.properties || {};

    const requiredFields = {
      crm_deal_id: hsDeal.id,
      source: "hubspot_crm",
      name: props.dealname,
      stage: props.dealstage,
      description: props.description,
      close_date: props.closedate,
      amount: props.amount ? parseFloat(props.amount) : null,
      expected_revenue: props.hs_forecast_amount
        ? parseFloat(props.hs_forecast_amount)
        : null,
      probability: props.hs_deal_stage_probability
        ? parseFloat(props.hs_deal_stage_probability) * 100
        : null,
      owner_id: props.hubspot_owner_id,
      territory: null, // HubSpot doesn't have territory
      forecast_category: props.hs_manual_forecast_category,
      crm_client_id: hsDeal.associations?.companies?.results?.[0]?.id || null,
      crm_primary_contact_id: null, // HubSpot uses many-to-many
    };

    // Additional fields
    const additional_info = {
      pipeline: props.pipeline,
      dealtype: props.dealtype,
      hs_analytics_source: props.hs_analytics_source,
      contact_ids:
        hsDeal.associations?.contacts?.results?.map((c) => c.id) || [],
    };

    return { ...requiredFields, additional_info };
  }

  static transformClient(hsCompany) {
    const props = hsCompany.properties || {};

    const requiredFields = {
      crm_client_id: hsCompany.id,
      source: "hubspot_crm",
      name: props.name,
      domain: props.domain,
      industry: props.industry,
      number_of_employees: props.numberofemployees
        ? parseInt(props.numberofemployees)
        : null,
      annual_revenue: props.annualrevenue
        ? parseFloat(props.annualrevenue)
        : null,
      billing_street: props.address,
      billing_city: props.city,
      billing_state: props.state,
      billing_postal_code: props.zip,
      billing_country: props.country,
      phone: props.phone,
      website: props.website,
    };

    const additional_info = {
      contact_ids:
        hsCompany.associations?.contacts?.results?.map((c) => c.id) || [],
    };

    return { ...requiredFields, additional_info };
  }

  static transformContact(hsContact) {
    const props = hsContact.properties || {};

    const requiredFields = {
      crm_contact_id: hsContact.id,
      source: "hubspot_crm",
      first_name: props.firstname,
      last_name: props.lastname,
      email: props.email,
      phone: props.phone,
      title: props.jobtitle,
      mailing_street: props.address,
      mailing_city: props.city,
      mailing_state: props.state,
      mailing_postal_code: props.zip,
      mailing_country: props.country,
      crm_client_id:
        hsContact.associations?.companies?.results?.[0]?.id || null,
    };

    const additional_info = {
      company: props.company,
      mobilephone: props.mobilephone,
      lifecyclestage: props.lifecyclestage,
      hubspot_owner_id: props.hubspot_owner_id,
      company_ids:
        hsContact.associations?.companies?.results?.map((c) => c.id) || [],
    };

    return { ...requiredFields, additional_info };
  }

  static transformProduct(hsProduct) {
    const props = hsProduct.properties || {};

    const requiredFields = {
      crm_product_id: hsProduct.id,
      source: "hubspot_crm",
      name: props.name,
      description: props.description,
      product_family: props.hs_product_type,
    };

    const additional_info = {
      hs_sku: props.hs_sku,
      price: props.price,
      hs_cost_of_goods_sold: props.hs_cost_of_goods_sold,
      hs_pricing_model: props.hs_pricing_model,
      hs_status: props.hs_status,
      deal_ids: hsProduct.associations?.deals?.results?.map((d) => d.id) || [],
    };

    return { ...requiredFields, additional_info };
  }

  static transformLineItem(hsLineItem) {
    const props = hsLineItem.properties || {};

    const requiredFields = {
      crm_line_item_id: hsLineItem.id,
      source: "hubspot_crm",
      name: props.name,
      crm_product_id: props.hs_product_id,
      crm_deal_id: hsLineItem.associations?.deals?.results?.[0]?.id || null,
      quantity: props.quantity ? parseFloat(props.quantity) : null,
      unit_price: props.hs_effective_unit_price
        ? parseFloat(props.hs_effective_unit_price)
        : null,
      list_price: props.price ? parseFloat(props.price) : null,
      total_price: props.amount ? parseFloat(props.amount) : null,
      description: props.description,
    };

    const additional_info = {
      hs_sku: props.hs_sku,
      hs_discount_percentage: props.hs_discount_percentage,
      hs_total_discount: props.hs_total_discount,
      hs_margin: props.hs_margin,
      hs_acv: props.hs_acv,
      hs_tcv: props.hs_tcv,
      hs_recurring_billing_period: props.hs_recurring_billing_period,
    };

    return { ...requiredFields, additional_info };
  }
}

module.exports = HubSpotTransformer;
