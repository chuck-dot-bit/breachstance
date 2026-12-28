# BreachStance

Cyber incident readiness, response and recovery for households and small organisations.

## Cloudflare Pages
- Production branch: `main`
- Framework preset: None
- Build command: `exit 0`
- Build output directory: `dist`

The public site is a static, browser-local toolkit: incident tracker, 60-second readiness check, Spot the Scam challenge, team drill, Prepare / Respond / Recover playbook, curated tools shop, and briefings. Checklist completion and the readiness score are self-assessments, not a security rating. This is not monitoring, live incident response, or a guarantee of protection.

Early access is a waitlist only. Planned pricing is the 23-Point BreachStance Readiness Standard at a flat 23 in the visitor's chosen currency: $23 USD / $23 CAD / €23 EUR per month. No payments or sensitive incident data are collected. Canonical site: https://breachstance.com

Add or revise tracker cards in `dist/incidents.js`. Keep verified items tied to public advisories, and label any practice card as an example.

Affiliate tracking IDs live in `dist/affiliate-config.js`. Amazon links use the US store and the `breachstance-20` placeholder tag. Do not add `amazon.ca` links until Canadian GST/HST verification is complete. Swap live partner IDs in that one file.
