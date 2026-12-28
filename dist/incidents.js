/* BreachStance tracker data.
   Edit this file to add or update incidents.
   Use verified public advisories, or mark a card as example: true.
   Do not invent unverified details about real organizations. */
window.BREACHSTANCE_INCIDENTS = [
  {
    id: "ai-official-impersonation",
    date: "2025-12",
    dateLabel: "Updated December 2025",
    region: "United States & Canada",
    kind: "AI impersonation",
    status: "verified",
    title: "AI texts and voice notes impersonating senior officials",
    summary: "The FBI and Canadian cyber authorities warned that criminals are using texts and AI-generated voice messages that claim to come from senior officials or trusted public figures.",
    whatHappened: "Public advisories from the FBI Internet Crime Complaint Center, and a joint Canadian Centre for Cyber Security and Canadian Anti-Fraud Centre notice, describe a campaign of smishing and vishing. Attackers send texts or AI-generated voice messages, try to build rapport, then often ask the person to move to an encrypted messaging app. From there they may request personal information, authentication codes, documents, introductions, or money.",
    whoAffected: "The published advisories describe targeting of officials, executives, family members, acquaintances, and other contacts. Any business leader, staff member, or family member who receives an unexpected official-sounding message can treat the pattern as relevant.",
    actions: [
      "Do not trust the display name, caller ID, or a familiar-sounding voice. Pause before you reply, click, or send anything.",
      "Verify the person through a previously known phone number or channel. Do not use contact details supplied in the unexpected message.",
      "Never share a one-time code, password, passport copy, or payment because a message sounds urgent. Report suspicious contact to local authorities, IC3 in the US, or the Canadian Anti-Fraud Centre."
    ],
    sources: [
      { label: "FBI IC3 advisory, May 2025", href: "https://www.ic3.gov/PSA/2025/PSA250515" },
      { label: "FBI update, December 2025", href: "https://www.fbi.gov/investigate/cyber/alerts/2025/senior-us-officials-continue-to-be-impersonated-in-malicious-messaging-campaign" },
      { label: "CCCS and CAFC joint advisory, June 2025", href: "https://antifraudcentre.ca/news-nouvelles/2025/2025-06-23-eng.htm" }
    ],
    briefing: "/blog/ai-voice-cloning-bank-impersonation-scams/",
    shop: "/shop/#yubikey-5-nfc"
  },
  {
    id: "vishing-voice-cloning",
    date: "2026-07",
    dateLabel: "Guidance updated July 2026",
    region: "Canada, with the same pattern across North America",
    kind: "AI voice scam",
    status: "verified",
    title: "Voice phishing and AI voice cloning",
    summary: "The Canadian Centre for Cyber Security explains how callers spoof numbers, clone voices, and pressure people to share credentials, codes, or money.",
    whatHappened: "This is a standing public guidance note, not a single company breach. It describes vishing: fraudulent calls that may spoof caller ID and, in more advanced cases, use AI to simulate a known person's voice. The caller often sounds calm, urgent, or helpful, then rushes the conversation toward a payment, password, or remote-access request.",
    whoAffected: "Anyone who answers the phone, especially people who can approve payments, reset accounts, or share workplace information. Families are also targeted with cloned voices of relatives.",
    actions: [
      "Hang up if a caller asks for a password, one-time code, remote access, or an urgent payment.",
      "Call back using a number you already know from a bill, contract, or saved contact. Do not use the number the caller provided.",
      "Agree a family or workplace safe word, and tell staff they will never be punished for pausing to verify."
    ],
    sources: [
      { label: "Canadian Centre for Cyber Security: What is vishing?", href: "https://www.cyber.gc.ca/en/what-voice-phishing-vishing-itsap00102" }
    ],
    briefing: "/blog/ai-voice-cloning-bank-impersonation-scams/",
    shop: "/shop/#1password"
  },
  {
    id: "business-email-compromise",
    date: "2024-09",
    dateLabel: "FBI IC3 guidance, updated 2024",
    region: "United States, Canada, and international transfers",
    kind: "Payment fraud",
    status: "verified",
    title: "Business email compromise and fake payment changes",
    summary: "The FBI IC3 describes BEC as a scam that tricks people who send money, often after an email account is compromised or impersonated.",
    whatHappened: "IC3 explains that business email compromise targets organizations and individuals who transfer funds. Criminals may compromise a real mailbox or impersonate a trusted sender, then request a payment, a change of bank details, or sensitive staff information. IC3 has reported this pattern against small local businesses as well as larger organizations.",
    whoAffected: "Owners, bookkeepers, finance staff, and anyone who can release a payment or change vendor banking details. Customers and suppliers can also be drawn in when a real mailbox is abused.",
    actions: [
      "Treat any change to payment instructions as unverified until you confirm it on a known phone number.",
      "If money has already moved, contact your bank immediately from official contact details and ask about a recall.",
      "Preserve the messages and report the incident to IC3 in the US, or to local police and the Canadian Anti-Fraud Centre in Canada."
    ],
    sources: [
      { label: "FBI IC3: Business Email Compromise", href: "https://www.ic3.gov/CrimeInfo/BEC" },
      { label: "FBI IC3 PSA: Business Email Compromise", href: "https://www.ic3.gov/PSA/2024/PSA240911" }
    ],
    briefing: "/blog/smb-invoice-bec-fraud-defence/",
    shop: "/shop/#yubikey-5c-nfc"
  },
  {
    id: "change-healthcare-2024",
    date: "2024-02",
    dateLabel: "Disclosed 2024; HHS FAQ updated August 2025",
    region: "United States healthcare, with lessons for any vendor-dependent business",
    kind: "Ransomware and vendor outage",
    status: "verified",
    title: "Change Healthcare ransomware and claims disruption",
    summary: "HHS OCR published FAQs on the Change Healthcare ransomware attack, including care disruption and a later notice that about 192.7 million individuals were impacted.",
    whatHappened: "HHS Office for Civil Rights opened investigations after a ransomware attack on Change Healthcare, a UnitedHealth Group unit. OCR's public FAQ states that Change Healthcare filed a breach report concerning a ransomware attack that resulted in a breach of protected health information. The same FAQ records that on July 31, 2025, Change Healthcare notified OCR that approximately 192.7 million individuals had been impacted. OCR also described an unprecedented impact on patient care and privacy.",
    whoAffected: "Patients, pharmacies, clinics, and other healthcare organizations that depended on Change Healthcare services. The practical lesson for other small businesses is vendor concentration: if one provider stops, billing, records, or customer service can stall even when your own office was not the first system hit.",
    actions: [
      "List the vendors your business cannot operate without, and write down how you would work for a week if one of them went offline.",
      "Keep an offline contact sheet for critical vendors, your bank, insurer, and IT support.",
      "If a vendor reports a breach, follow their official notice, watch for follow-on phishing, and ask your privacy or legal adviser what notices you may owe."
    ],
    sources: [
      { label: "HHS OCR: Change Healthcare cybersecurity incident FAQ", href: "https://www.hhs.gov/hipaa/for-professionals/special-topics/change-healthcare-cybersecurity-incident-frequently-asked-questions/index.html" }
    ],
    briefing: "/blog/what-is-encryption/",
    shop: "/shop/#ironkey"
  },
  {
    id: "us-treasury-beyondtrust-2024",
    date: "2024-12",
    dateLabel: "CISA update January 6, 2025",
    region: "United States",
    kind: "Remote-support compromise",
    status: "verified",
    title: "U.S. Treasury incident involving remote-support software",
    summary: "CISA said it was working with the Treasury Department and BeyondTrust after a cybersecurity incident at Treasury, and that there was no indication other federal agencies were impacted at that time.",
    whatHappened: "On January 6, 2025, CISA published a short public update: it was working closely with the Treasury Department and BeyondTrust to understand and mitigate a cybersecurity incident from the previous week. CISA said that, at that time, there was no indication any other federal agencies had been impacted. This tracker does not add technical claims beyond that public statement.",
    whoAffected: "The public CISA note names the U.S. Department of the Treasury and BeyondTrust. The useful takeaway for a small business is broader: remote-support and privileged-access tools deserve the same care as email and banking, including MFA, vendor review, and a plan if the tool is unavailable.",
    actions: [
      "Ask who can remotely access your computers, and confirm those tools use strong authentication.",
      "Keep a current list of IT vendors and how to reach them if email or remote support is down.",
      "If a vendor reports a security incident, follow their official advisory and your IT responder. Do not install tools from unexpected messages."
    ],
    sources: [
      { label: "CISA update on the Treasury breach", href: "https://www.cisa.gov/news-events/news/cisa-update-treasury-breach" }
    ],
    briefing: "/blog/what-is-a-hardware-security-key/",
    shop: "/shop/#yubikey-5c-nfc"
  },
  {
    id: "nevada-state-attack-2025",
    date: "2025-08",
    dateLabel: "CISA statement August 27, 2025",
    region: "Nevada, United States",
    kind: "Public-service disruption",
    status: "verified",
    title: "Cyber attack affecting State of Nevada services",
    summary: "CISA said it was supporting Nevada after an August 24, 2025 cyber attack that affected essential services, with restoration of critical services as the priority.",
    whatHappened: "CISA's August 27, 2025 statement said the agency and partners were working with Nevada officials after an August 24 cyber attack targeting the state and impacting essential services. CISA said the investigation into the origins was ongoing, and that its priority was helping restore networks for lifesaving and critical services. This card does not speculate about the cause or the full scope.",
    whoAffected: "Nevada residents and organizations that rely on state services. For a small business, the calm lesson is continuity: know which public services, payments, or licences you need, and how you would operate if a key online service were interrupted.",
    actions: [
      "Write down the public services and portals your business depends on, and an offline fallback for each.",
      "Keep printed or offline copies of licences, insurance, and emergency contacts.",
      "Follow official state or agency notices. Ignore unexpected messages that ask you to 'restore access' through a new link."
    ],
    sources: [
      { label: "CISA: support to the State of Nevada", href: "https://www.cisa.gov/news-events/news/cisa-and-partners-providing-real-time-incident-response-cyber-attack-state-nevada" }
    ],
    briefing: "/blog/telecom-breach-playbook-rogers-sim-swap/",
    shop: "/shop/#travel-router"
  },
  {
    id: "example-vendor-notice",
    date: "template",
    dateLabel: "Example card · not a live incident",
    region: "Template for any North American business",
    kind: "Example / template",
    status: "example",
    title: "Example: a vendor emails that customer records may be exposed",
    summary: "This labelled example shows how a 2-Minute Check should read when a supplier reports a possible breach. It is not a report about a real company.",
    whatHappened: "EXAMPLE ONLY. Imagine a payroll, booking, or cloud vendor sends a notice that an unauthorized party may have accessed customer names, emails, or invoices. The notice is still incomplete. Your job is to confirm the notice is genuine, protect your own accounts, and decide who needs a calm update.",
    whoAffected: "EXAMPLE ONLY. Staff who use the vendor, customers whose contact details sit in that system, and anyone who might receive a follow-on phishing email that quotes the real incident.",
    actions: [
      "Confirm the notice by visiting the vendor's official website or calling a known number. Do not use links or phone numbers from a forwarded email alone.",
      "Reset vendor passwords from a clean device, turn on MFA, and watch for fake 'support' calls that mention the incident.",
      "Ask your IT, privacy, or legal adviser what records were involved and whether customers or regulators need a notice. Share only confirmed facts."
    ],
    sources: [
      { label: "CISA ransomware and incident guidance", href: "https://www.cisa.gov/stopransomware/ransomware-guide" },
      { label: "Report a cyber incident in Canada", href: "https://www.cyber.gc.ca/en/incident-management" }
    ],
    briefing: "/blog/2fa-vs-mfa-adoption-stats/",
    shop: "/shop/"
  }
];
