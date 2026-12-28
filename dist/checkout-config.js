/* BreachStance Stripe Managed Payments checkout links.
   Swap live Payment Link URLs here. Homepage, shop, and briefings read this file.
   Stripe is Merchant of Record for global tax, GST, and VAT collection.
   Do not alter these URLs unless the live Payment Links themselves change. */
window.BREACHSTANCE_CHECKOUT = {
  storageKey: "breachstance-currency-v1",
  trustLine: "Global taxes handled automatically by Stripe · Cancel anytime.",
  plans: {
    USD: {
      url: "https://buy.stripe.com/9B68wPcS8aa00LHcDWaR200",
      amount: "$23",
      code: "USD",
      period: "USD/mo",
      display: "$23 USD/mo",
      label: "USD / month",
      alt: "Also $23 CAD · €23 EUR per month"
    },
    CAD: {
      url: "https://buy.stripe.com/fZubJ1f0g81S51XcDWaR201",
      amount: "$23",
      code: "CAD",
      period: "CAD/mo",
      display: "$23 CAD/mo",
      label: "CAD / month",
      alt: "Also $23 USD · €23 EUR per month"
    },
    EUR: {
      url: "https://buy.stripe.com/28E8wP4lC2Hy8e99rKaR202",
      amount: "€23",
      code: "EUR",
      period: "EUR/mo",
      display: "€23 EUR/mo",
      label: "EUR / month",
      alt: "Also $23 USD · $23 CAD per month"
    }
  }
};
