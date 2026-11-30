// Prices are INTEGER NAIRA. Never floats, never formatted strings.

export type Tier = {
  id: string;
  name: string;
  scope: string;
  includes: string[];
  priceNgn: number;
  priceUsd?: number;
  showExact: boolean; // false => render as "from ₦X"
  isMonthly?: boolean;
  delivery: string;
  revisions?: number;
};

export type Vertical = {
  slug: string;
  name: string;
  short: string; // one line, used on the homepage card
  headline: string;
  intro: string;
  builtFor: string;
  tiers: Tier[];
  faq: { q: string; a: string }[];
};

// Shared with the homepage contact section so there is a single source of truth.
// Keep in sync with COMPANY.whatsappDisplay in src/lib/company.ts
export const WHATSAPP_NUMBER = "2347012528929";

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatNaira(amount: number) {
  return nairaFormatter.format(amount);
}

export function formatUsd(amount: number) {
  return usdFormatter.format(amount);
}

export function formatTierPrice(tier: Pick<Tier, "priceNgn" | "showExact" | "isMonthly">) {
  const base = formatNaira(tier.priceNgn);
  const withPrefix = tier.showExact ? base : `from ${base}`;
  return tier.isMonthly ? `${withPrefix} / month` : withPrefix;
}

export const VERTICALS: Vertical[] = [
  {
    slug: "fashion",
    name: "Fashion Brands & Houses",
    short: "Storefronts, made-to-measure ordering, and stock that stays accurate.",
    headline: "Instagram sells the first item. It does not sell the second.",
    intro:
      "Instagram cannot handle a customer who wants to browse forty pieces, check a size chart, and pay at midnight without messaging anyone. These packages close that gap.",
    builtFor:
      "Ready-to-wear labels, bespoke tailoring houses, accessory and footwear brands, and fashion institutes with a retail arm.",
    tiers: [
      {
        id: "lookbook",
        name: "Lookbook",
        scope: "A brand presence that presents the collection properly and routes buyers to you.",
        includes: [
          "Brand site with collection galleries",
          "Size guide and fit information",
          "Stockist and atelier details",
          "WhatsApp click-to-order",
          "Mobile-first build",
          "Own domain and business email setup",
        ],
        priceNgn: 450000,
        showExact: true,
        delivery: "10 working days",
        revisions: 2,
      },
      {
        id: "commerce",
        name: "Commerce",
        scope: "A full store that takes money without anyone having to answer a message.",
        includes: [
          "Everything in Lookbook",
          "Variants, sizes and stock levels",
          "Paystack checkout",
          "Order management dashboard",
          "Discount and referral codes",
          "Customer email flow",
          "Google Analytics and Search Console",
        ],
        priceNgn: 950000,
        showExact: true,
        delivery: "21 working days",
        revisions: 2,
      },
      {
        id: "atelier",
        name: "Atelier",
        scope: "For houses selling made-to-measure alongside ready-to-wear.",
        includes: [
          "Everything in Commerce",
          "Made-to-measure order flow with measurement capture",
          "Appointment booking",
          "Customer accounts and order history",
          "Deposit and balance payment split",
          "Dispatch integration",
          "Multi-channel stock sync",
        ],
        priceNgn: 2200000,
        showExact: true,
        delivery: "45 working days",
        revisions: 2,
      },
    ],
    faq: [
      {
        q: "Can I update the collection myself?",
        a: "Yes, from Commerce upward. The admin dashboard lets you add pieces, change prices, and adjust stock without contacting us. Lookbook is a fixed presentation site — content changes there are billed hourly or covered by a care plan.",
      },
      {
        q: "Do you handle product photography?",
        a: "No. We will recommend photographers we have worked with, or build around images you already have. Photography is excluded from every package.",
      },
      {
        q: "What happens when a piece sells out?",
        a: "Stock levels update automatically at checkout. You can set an item to show as sold out rather than hiding it, which is usually better — a sold-out piece is evidence the brand sells.",
      },
    ],
  },
  {
    slug: "education",
    name: "Schools, Institutes & Training",
    short: "Admissions, student portals, and fee collection that reconciles.",
    headline: "Parents decide before they ever visit.",
    intro:
      "The cost of a weak online presence in this sector is not lost browsing. It is enrolments that go to the school with a working application form.",
    builtFor:
      "Private primary and secondary schools, vocational and skills institutes, professional training providers, and tutorial centres.",
    tiers: [
      {
        id: "admissions",
        name: "Admissions",
        scope: "Turn enquiries into completed applications with the fee already paid.",
        includes: [
          "Institution site with programme pages",
          "Online application form with document upload",
          "Application fee payment via Paystack",
          "Enquiry routing to the right staff member",
          "Own domain and business email setup",
        ],
        priceNgn: 650000,
        showExact: true,
        delivery: "14 working days",
        revisions: 2,
      },
      {
        id: "institute",
        name: "Institute",
        scope: "Run intakes, track attendance and tuition, and issue certificates.",
        includes: [
          "Everything in Admissions",
          "Student portal",
          "Cohort and intake management",
          "Attendance tracking",
          "Tuition instalment tracking",
          "Automated certificate generation",
          "Referral codes",
          "Staff roles and permissions",
        ],
        priceNgn: 1600000,
        showExact: true,
        delivery: "35 working days",
        revisions: 2,
      },
      {
        id: "campus",
        name: "Campus",
        scope: "Multi-site operations with results, parent access and staff records.",
        includes: [
          "Everything in Institute",
          "Multi-campus support",
          "Results and transcripts",
          "Parent access portal",
          "Staff records and payroll-lite under current Nigerian statutory rules",
          "Management reporting",
        ],
        priceNgn: 3500000,
        showExact: false,
        delivery: "10 weeks",
        revisions: 2,
      },
    ],
    faq: [
      {
        q: "Can parents pay fees in instalments?",
        a: "Yes, from Institute upward. You define the schedule per programme, and the system tracks what has been paid against what is outstanding per student.",
      },
      {
        q: "We already use a school management system. Can you connect to it?",
        a: "Usually. It depends on whether it exposes an API or a database we can read. That question is answered during scoping, before you commit, and if the answer is no we tell you rather than building a fragile workaround.",
      },
      {
        q: "What happens during admissions season if the site goes down?",
        a: "That is what the Business and Critical care plans exist for. If you run seasonal peaks, take a care plan before the season, not during it.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Clinics, Diagnostics & Medical IT",
    short: "Records, billing and lab workflow that survive a power cut.",
    headline: "Priced in naira, and it works when the network drops.",
    intro:
      "Nigerian clinical software fails for two reasons: it is priced in dollars, so a currency move doubles the operating cost overnight, and it assumes power and connectivity that are not there. Everything we build for this sector addresses both.",
    builtFor:
      "Private clinics and hospitals, dental practices, diagnostic and imaging labs, and HMO-facing group practices.",
    tiers: [
      {
        id: "presence",
        name: "Practice Presence",
        scope: "Be findable and bookable before the first phone call.",
        includes: [
          "Clinic site with services and consultant profiles",
          "Online appointment booking with confirmation",
          "Secure enquiry capture",
          "Directions and opening hours",
          "Own domain and business email setup",
        ],
        priceNgn: 750000,
        showExact: true,
        delivery: "14 working days",
        revisions: 2,
      },
      {
        id: "core",
        name: "Practice Core",
        scope: "Records, queue and billing, built for cash, HMO and NHIA in parallel.",
        includes: [
          "Patient records",
          "Appointment and queue management",
          "Consultation notes",
          "Prescriptions",
          "Billing separating cash-pay, HMO and NHIA workflows",
          "Offline-tolerant: records entered during an outage sync when the connection returns",
          "Staff roles and audit trail",
        ],
        priceNgn: 2800000,
        showExact: true,
        delivery: "10 weeks",
        revisions: 2,
      },
      {
        id: "diagnostics",
        name: "Diagnostics",
        scope: "Order to result, including the referring doctor.",
        includes: [
          "Everything in Practice Core",
          "Laboratory order and result workflow",
          "Referring-doctor portal",
          "Result delivery to patients",
          "Equipment and inventory tracking",
          "Turnaround time reporting",
        ],
        priceNgn: 4500000,
        showExact: false,
        delivery: "14 weeks",
        revisions: 2,
      },
      {
        id: "hosted",
        name: "Practice Core, hosted",
        scope:
          "The same system as a subscription, with a one-time ₦350,000 setup and data migration fee. Suits practices that would rather not carry a capital cost. Does not include source code ownership.",
        includes: [
          "Everything in Practice Core",
          "Hosting, backups and updates included",
          "Single site",
          "Support during working hours",
        ],
        priceNgn: 95000,
        showExact: true,
        isMonthly: true,
        delivery: "3 weeks to go live",
      },
    ],
    faq: [
      {
        q: "Is this a certified medical device?",
        a: "No. We build clinical administration and records systems. We do not build or sell medical devices, diagnostic decision tools, or anything requiring regulatory device approval.",
      },
      {
        q: "How is patient data protected?",
        a: "Data handling is designed to the Nigeria Data Protection Act — access control by role, audit trails, encrypted transport and storage. Where your practice needs a formal compliance audit, we will say so and work alongside a qualified assessor rather than claiming that competence ourselves.",
      },
      {
        q: "What actually happens when the internet goes down?",
        a: "Consultations continue. Records entered during the outage are held locally and sync when the connection returns. Billing that requires a live payment gateway will queue rather than fail.",
      },
      {
        q: "We are comparing you against an off-the-shelf EMR.",
        a: "Then compare honestly. If you need a standard EMR and nothing more, an established product will be cheaper and faster than a custom build, and we will tell you so. Build with us when the workflow is genuinely yours — an unusual HMO mix, a lab process, a multi-site structure the off-the-shelf products do not fit.",
      },
    ],
  },
  {
    slug: "startups",
    name: "IT & SaaS Startup Collaboration",
    short: "Audits, rescues, MVP sprints and embedded senior engineering.",
    headline: "You are buying engineering judgement, not a finished artefact.",
    intro:
      "Startup work is priced differently because the deliverable is different. These are engagement models against a moving target, not fixed builds.",
    builtFor:
      "Pre-seed and seed startups, technical founders needing capacity, and non-technical founders who shipped something with an AI builder and hit production.",
    tiers: [
      {
        id: "audit",
        name: "Technical Audit",
        scope:
          "Five days on your codebase and infrastructure, ending in a written verdict. Credited in full against any engagement that follows.",
        includes: [
          "Architecture assessment",
          "Security and data-isolation findings",
          "Deployment and scaling risk",
          "Effort to remediate, costed",
          "An honest verdict on rebuild versus repair",
        ],
        priceNgn: 450000,
        priceUsd: 350,
        showExact: true,
        delivery: "5 working days",
      },
      {
        id: "rescue",
        name: "Rescue & Rebuild",
        scope:
          "For products built on Lovable, Bolt, v0, Base44 or similar that have hit production and started failing.",
        includes: [
          "Backend rebuilt properly",
          "Tenant isolation enforced at the database, not in frontend code",
          "Money handled as integers",
          "Migration history restored",
          "Deployment pipeline built",
          "Existing front end preserved",
        ],
        priceNgn: 2800000,
        priceUsd: 2100,
        showExact: false,
        delivery: "5–8 weeks",
      },
      {
        id: "mvp",
        name: "MVP Sprint",
        scope: "Six weeks, one core loop shipped to production. Not a prototype.",
        includes: [
          "Schema design",
          "API and front end",
          "Authentication",
          "Payments where required",
          "Deployment pipeline",
          "Handover documentation",
        ],
        priceNgn: 4500000,
        priceUsd: 3400,
        showExact: true,
        delivery: "6 weeks",
      },
      {
        id: "embedded",
        name: "Embedded Engineering",
        scope: "Three days per week of senior engineering inside your team. Minimum three months.",
        includes: ["Architecture ownership", "Code review", "Hiring input", "Hands-on delivery"],
        priceNgn: 1800000,
        priceUsd: 1400,
        showExact: true,
        isMonthly: true,
        delivery: "Ongoing",
      },
    ],
    faq: [
      {
        q: "Will you work for equity?",
        a: "Partly. We consider a cash-and-equity blend where cash covers at least 50% of the engagement, the company is incorporated with a clean cap table, and the equity is in a proper instrument. We do not work for equity alone. A founder who cannot fund half a build usually cannot fund the runway to make the equity worth anything.",
      },
      {
        q: "Who owns the code?",
        a: "You do, on final payment. Repository, infrastructure and credentials transfer to your accounts, including if you later move to another team.",
      },
      {
        q: "Can the MVP Sprint really ship in six weeks?",
        a: "One core loop, yes — provided scope is fixed at the start and stays fixed. The sprint fails when the definition of the core loop changes in week three. Anything outside the agreed loop becomes a written change order.",
      },
    ],
  },
  {
    slug: "infrastructure",
    name: "IT Infrastructure & Networks",
    short: "Networks that were designed, and deployments that roll back cleanly.",
    headline: "The half of the business that does not show up on a screen.",
    intro:
      "Most Nigerian offices quietly lose several hours a week to a network that was never designed, only accumulated. This is where that gets fixed.",
    builtFor:
      "Offices of 10–150 staff, multi-site businesses, marine and remote operations, and any company whose team has learned to accept that the internet is simply bad on Tuesdays.",
    tiers: [
      {
        id: "network",
        name: "Network Build",
        scope:
          "A network that was planned rather than accumulated. Hardware quoted separately at cost plus 12%.",
        includes: [
          "Site survey",
          "Structured cabling design",
          "Router and switch configuration",
          "VLAN segmentation",
          "Guest network isolation",
          "Correctly sized DHCP scope",
          "Automatic failover between fibre, Starlink and 4G",
        ],
        priceNgn: 850000,
        showExact: false,
        delivery: "5–10 working days",
      },
      {
        id: "cloud",
        name: "Cloud & Deployment Foundation",
        scope: "Ship without holding your breath.",
        includes: [
          "Containerised application deployment",
          "CI/CD pipeline",
          "Separated staging and production environments",
          "Automated backups with restore testing",
          "Monitoring and alerting",
          "Zero-downtime deploys with a working rollback path",
          "CDN and WAF in front",
        ],
        priceNgn: 1200000,
        showExact: true,
        delivery: "3 weeks",
      },
      {
        id: "managed",
        name: "Managed Infrastructure",
        scope: "Covers up to two production environments.",
        includes: [
          "Proactive monitoring",
          "Security patching",
          "Backup verification",
          "Capacity review",
          "Incident response within an agreed window",
        ],
        priceNgn: 250000,
        showExact: true,
        isMonthly: true,
        delivery: "Ongoing",
      },
      {
        id: "connectivity",
        name: "Connectivity Advisory",
        scope:
          "Independent assessment of VSAT, Starlink, fibre and 4G options for your site or fleet. We sell no hardware on commission, so the recommendation is not a sales document.",
        includes: ["Written recommendation", "Cost model across options", "Coverage and redundancy analysis"],
        priceNgn: 300000,
        showExact: true,
        delivery: "5 working days",
      },
    ],
    faq: [
      {
        q: "Do you supply the hardware?",
        a: "We can, at supplier cost plus a 12% handling margin, with the supplier invoice shown to you. You can also buy it yourself and we will specify exactly what to get.",
      },
      {
        q: "Our Wi-Fi drops when the office is full. Is that a hardware problem?",
        a: "Often it is not. The most common cause is a DHCP scope too small for the number of devices, which presents as random disconnections that look like a hardware fault. That gets diagnosed during the site survey.",
      },
      {
        q: "Can you support us after the build?",
        a: "Yes, through the Managed Infrastructure retainer. Without a retainer, post-build support is billed hourly.",
      },
    ],
  },
  {
    slug: "compliance",
    name: "Tax Compliance & e-Invoicing",
    short: "NRS Merchant Buyer Solution integration, audit to go-live.",
    headline: "The mandate is live. Invoices outside it carry penalty exposure.",
    intro:
      "The Nigeria Revenue Service e-invoicing mandate is in force for large taxpayers and became mandatory for medium taxpayers with turnover between ₦1 billion and ₦5 billion on 1 July 2026, with enforcement following in 2027. Invoices outside the framework risk penalties and lost input VAT recovery.",
    builtFor: "Businesses with turnover above ₦1 billion, and their finance and ERP teams.",
    tiers: [
      {
        id: "readiness",
        name: "Readiness Audit",
        scope: "Five days establishing exactly how far you are from compliant. Credited against integration work.",
        includes: [
          "Current invoicing data mapped against required Peppol BIS Billing 3.0 fields",
          "TIN and VAT data hygiene review",
          "Access Point Provider versus direct API decision",
          "Costed remediation plan",
        ],
        priceNgn: 400000,
        showExact: true,
        delivery: "5 working days",
      },
      {
        id: "integration",
        name: "MBS Integration",
        scope: "Your ERP or accounting system connected to the NRS Merchant Buyer Solution.",
        includes: [
          "Field mapping",
          "Transmission and CSID / QR handling",
          "Failure queue and retry logic",
          "Reconciliation reporting",
          "Staff training",
        ],
        priceNgn: 2500000,
        showExact: false,
        delivery: "6–9 weeks",
      },
      {
        id: "compliance-retainer",
        name: "Compliance Retainer",
        scope: "Someone watching it during filing periods.",
        includes: [
          "Transmission failure monitoring",
          "Format updates as NRS revises the specification",
          "Monthly reconciliation",
          "Named contact during filing periods",
        ],
        priceNgn: 180000,
        showExact: true,
        isMonthly: true,
        delivery: "Ongoing",
      },
    ],
    faq: [
      {
        q: "Are you tax advisers?",
        a: "No. We are software engineers. We build and operate the technical integration; your accountant or tax adviser remains responsible for the tax positions taken.",
      },
      {
        q: "Our turnover is below ₦1 billion. Do we need this now?",
        a: "Not yet. Your phase falls later in the rollout. Take the readiness audit if you want to plan the budget, but the integration itself can wait — and we would rather say that than sell you work you do not need this year.",
      },
      {
        q: "Should we integrate directly or use an Access Point Provider?",
        a: "It depends on transaction volume, your ERP, and whether you have internal capacity to maintain the integration. That is the central question the readiness audit answers.",
      },
    ],
  },
];

export const CARE_PLANS = [
  {
    id: "essential",
    name: "Essential",
    priceNgn: 75000,
    response: "2 working days",
    covers:
      "Hosting oversight, security updates, backups, uptime monitoring, up to 2 hours of content or minor changes per month.",
  },
  {
    id: "business",
    name: "Business",
    priceNgn: 180000,
    response: "Next working day",
    covers:
      "Everything in Essential plus up to 8 hours of changes and small features per month, payment reconciliation checks, monthly performance report, quarterly review call.",
  },
  {
    id: "critical",
    name: "Critical",
    priceNgn: 450000,
    response: "4 hours",
    covers:
      "Everything in Business plus up to 20 hours per month, 24/7 incident escalation, named engineer, disaster recovery testing, written SLA.",
  },
];

export const UNIVERSAL_INCLUSIONS = [
  "You own everything. Domains, repositories, servers, database and all credentials are registered in your name and handed over at completion — including if you later move to a different provider.",
  "Timelines run from the day we receive your content and access in full, not from the day you sign.",
  "Two rounds of revision are included. Further rounds are billed at ₦25,000 each.",
  "Post-launch support at no cost: 30 days on packages under ₦1,000,000, 90 days above it.",
];

export const EXCLUSIONS = [
  "Domain registration, hosting, cloud and server costs, and third-party licences — registered in your name, paid by you.",
  "Payment gateway transaction fees, charged by Paystack or the relevant provider.",
  "Hardware, quoted separately at supplier cost plus a 12% handling margin with the supplier invoice shown to you.",
  "Photography, copywriting, logo and brand identity design.",
  "Paid advertising, social media management, and SEO campaigns beyond the technical foundation built into each package.",
];

export const PROCESS = [
  {
    step: 1,
    name: "Scope",
    detail: "We agree exactly what is being built and write it down. Nothing starts until this is signed.",
  },
  {
    step: 2,
    name: "Discovery",
    detail: "You send content, assets and access. The delivery clock starts here, not at signing.",
  },
  {
    step: 3,
    name: "Build",
    detail: "You get a working link you can open on your phone, not a picture of a design.",
  },
  {
    step: 4,
    name: "Revision",
    detail: "Two rounds included. Changes outside the agreed scope become a written change order first.",
  },
  {
    step: 5,
    name: "Launch & handover",
    detail: "Live on your domain, with your credentials, your admin login, and documentation.",
  },
];

export const TERMS = {
  vatNote: "Prices exclude 7.5% VAT and third-party costs.",
  validity: "Naira prices are held for 90 days from date of issue.",
  paymentUnder1m: "Engagements up to ₦1,000,000 — 50% on signing, 50% on your sign-off before go-live.",
  paymentOver1m:
    "Engagements above ₦1,000,000 — 40% on signing, 30% at an agreed midpoint milestone, 30% on sign-off.",
  retainers: "Retainers invoiced in advance, payable within 7 days.",
  international: "International engagements are invoiced in USD, converted at the CBN official rate on the invoice date.",
};

export const HOURLY = {
  ngn: 35000,
  usd: 45,
  note:
    "Where a package does not fit, we scope custom work hourly with a written estimate and a not-to-exceed ceiling before work starts.",
};

export function getVertical(slug?: string) {
  return VERTICALS.find((v) => v.slug === slug);
}

export const PACKAGE_SLUGS = VERTICALS.map((v) => v.slug);

/**
 * Lowest one-off engagement price in a vertical, used for the "from" figure on
 * the homepage cards. Monthly retainers are excluded — a recurring fee is not an
 * entry price for a build. The figure returned is always one of the tier prices
 * as written in this file; nothing is averaged, discounted or derived.
 */
export function entryPriceNgn(vertical: Vertical) {
  const oneOff = vertical.tiers.filter((t) => !t.isMonthly);
  return Math.min(...(oneOff.length ? oneOff : vertical.tiers).map((t) => t.priceNgn));
}

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function tierEnquiryPath(verticalSlug: string, tierId: string) {
  return `/contact?package=${encodeURIComponent(verticalSlug)}&tier=${encodeURIComponent(tierId)}`;
}

export function tierWhatsappLink(vertical: Vertical, tier: Tier) {
  return whatsappLink(
    `Hi Quantivek. I would like to enquire about the ${tier.name} package under ${vertical.name}.`,
  );
}
