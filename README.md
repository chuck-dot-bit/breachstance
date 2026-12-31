# BreachStance

Cyber incident readiness, response and recovery for households and small organisations.

## Cloudflare Pages
- Production branch: `main`
- Framework preset: None
- Build command: `exit 0`
- Build output directory: `dist`

The public site is a static, browser-local toolkit: incident tracker, 60-second readiness check, Spot the Scam challenge, team drill, Prepare / Respond / Recover playbook, US Amazon tools shop, and briefings. Checklist completion and the readiness score are self-assessments, not a security rating. This is not monitoring, live incident response, or a guarantee of protection.

The 23-Point BreachStance Readiness Standard is $23 USD / $23 CAD / €23 EUR per month. Checkout uses Stripe Managed Payments Payment Links stored in `dist/checkout-config.js`. Stripe is merchant of record for global tax, GST, and VAT. The site itself does not collect card numbers or sensitive incident data. Canonical site: https://breachstance.com

Privacy Policy: https://breachstance.com/privacy  
Terms and Conditions: https://breachstance.com/terms  
Support: support@breachstance.com

Add or revise tracker cards in `dist/incidents.js`. Keep verified items tied to public advisories, and label any practice card as an example.

Affiliate tracking IDs live in `dist/affiliate-config.js`. The shop lists verified US Amazon product pages with the `breachstance-20` tag. Do not add `amazon.ca` links until Canadian GST/HST verification is complete. Swap live partner IDs in that one file.
