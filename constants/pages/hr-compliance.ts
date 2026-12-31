import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-compliance",
  template: "hr-feature",
  title: "Global Payroll & Compliance",
  description:
    "Manage international payroll, employee payments, currencies and statutory obligations from one connected workforce platform.",
  blocks: [
    {
      type: "hero",
      variant: "split",
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Workforce Management",
          href: "/hr",
        },
        {
          label: "Global Payroll & Compliance",
        },
      ],
      eyebrow: "GLOBAL PAYROLL & WORKFORCE COMPLIANCE SOFTWARE",
      title: "Pay your team across borders, without the payroll headaches",
      lead: "Manage international payroll, employee payments, currencies and statutory obligations from one connected workforce platform.",
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Explore Solutions",
          href: "#features",
          variant: "outline",
        },
      ],
      mock: {
        title: "Cavaliers OS / Global Payroll & Workforce Compliance",
        flat: false,
        badge: "Demo data",
        tabs: ["Global Overview", "International Payroll", "Payments", "Compliance"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Countries",
                  value: "4",
                  delta: "",
                },
                {
                  label: "Workers",
                  value: "312",
                  delta: "",
                },
                {
                  label: "Pending payments",
                  value: "18",
                  delta: "",
                },
              ],
            },
            {
              kind: "bars",
              items: [
                {
                  label: "Nigeria",
                  value: "46%",
                  percent: 46,
                },
                {
                  label: "Kenya",
                  value: "22%",
                  percent: 22,
                },
                {
                  label: "Ghana",
                  value: "18%",
                  percent: 18,
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Currency",
                  value: "USD",
                  delta: "",
                },
                {
                  label: "Period",
                  value: "Oct 2026",
                  delta: "",
                },
                {
                  label: "Status",
                  value: "In review",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Product Designer",
                  amount: "$412,000",
                  pill: null,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product Manager",
                  amount: "$380,500",
                  pill: null,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Backend Engineer",
                  amount: "$455,200",
                  pill: null,
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Kenya · KES",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Ghana · GHS",
                  pill: {
                    text: "Paid",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "South Africa · ZAR",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "NG",
                  color: "#0B5224",
                  title: "PAYE tax",
                  sub: "NG · Oct 2026 · due 10 Nov",
                  pill: {
                    text: "Due soon",
                    tone: "y",
                  },
                },
                {
                  initials: "NG",
                  color: "#55834C",
                  title: "Pension contribution",
                  sub: "NG · Oct 2026 · due 7 Nov",
                  pill: {
                    text: "Due soon",
                    tone: "y",
                  },
                },
                {
                  initials: "KE",
                  color: "#C88D14",
                  title: "NSSF",
                  sub: "KE · Oct 2026 · due 9 Nov",
                  pill: {
                    text: "Due soon",
                    tone: "y",
                  },
                },
                {
                  initials: "GH",
                  color: "#2F5F2C",
                  title: "SSNIT",
                  sub: "GH · Oct 2026 · due 14 Nov",
                  pill: {
                    text: "Due soon",
                    tone: "y",
                  },
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "ibb9987",
          title: "Simpler global payroll",
          tint: true,
          text: "Manage payroll information across countries from one place.",
        },
        {
          icon: "i471246",
          title: "More flexible payments",
          tint: true,
          text: "Coordinate employee and contractor payments in supported currencies.",
        },
        {
          icon: "i7b79ad",
          title: "Better compliance oversight",
          tint: true,
          text: "Keep statutory requirements, deadlines and records organised.",
        },
      ],
      eyebrow: "THE VALUE",
      titleWidth: 900,
      title: "Managing an international team shouldn't mean managing more complexity",
      leadWidth: 720,
      lead: [
        "Bring international payroll, payment records and country-specific obligations together, with less administrative work for your HR and finance teams.",
      ],
      align: "center",
      id: "features",
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "GLOBAL PAYROLL MANAGEMENT",
      titleWidth: 600,
      title: "One place to manage payroll across countries",
      lead: [
        "Whether your employees work locally or internationally, keep payroll records, pay cycles and compensation information organised.",
      ],
      actions: [
        {
          label: "Explore Global Payroll",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Multi-Country Payroll Management",
          text: "Manage payroll information for employees in different countries.",
        },
        {
          icon: "i720570",
          title: "Local Currency Payroll",
          text: "Prepare compensation records in applicable local currencies.",
        },
        {
          icon: "i7ad64d",
          title: "Flexible Payroll Schedules",
          text: "Set payroll cycles based on relevant employment arrangements.",
        },
        {
          icon: "ib0acdb",
          title: "Salary & Deduction Management",
          text: "Organise earnings, allowances and applicable deductions.",
        },
        {
          icon: "i07e3e0",
          title: "Payroll Review & Approval",
          text: "Coordinate payroll reviews before payment instructions are finalised.",
        },
        {
          icon: "i149ad4",
          title: "Global Payroll Reporting",
          text: "Review payroll records and costs across countries.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Global Payroll Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Nigeria", "Kenya", "Ghana", "South Africa"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Currency",
                  value: "NGN",
                  delta: "",
                },
                {
                  label: "Period",
                  value: "Oct 2026",
                  delta: "",
                },
                {
                  label: "Status",
                  value: "In review",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Product Designer",
                  amount: "₦412,000",
                  pill: null,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product Manager",
                  amount: "₦380,500",
                  pill: null,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Backend Engineer",
                  amount: "₦455,200",
                  pill: null,
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Currency",
                  value: "KES",
                  delta: "",
                },
                {
                  label: "Period",
                  value: "Oct 2026",
                  delta: "",
                },
                {
                  label: "Status",
                  value: "In review",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Product Designer",
                  amount: "KSh412,000",
                  pill: null,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product Manager",
                  amount: "KSh380,500",
                  pill: null,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Backend Engineer",
                  amount: "KSh455,200",
                  pill: null,
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Currency",
                  value: "GHS",
                  delta: "",
                },
                {
                  label: "Period",
                  value: "Oct 2026",
                  delta: "",
                },
                {
                  label: "Status",
                  value: "In review",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Product Designer",
                  amount: "GH₵412,000",
                  pill: null,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product Manager",
                  amount: "GH₵380,500",
                  pill: null,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Backend Engineer",
                  amount: "GH₵455,200",
                  pill: null,
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Currency",
                  value: "ZAR",
                  delta: "",
                },
                {
                  label: "Period",
                  value: "Oct 2026",
                  delta: "",
                },
                {
                  label: "Status",
                  value: "In review",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Product Designer",
                  amount: "R412,000",
                  pill: null,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product Manager",
                  amount: "R380,500",
                  pill: null,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Backend Engineer",
                  amount: "R455,200",
                  pill: null,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "INTERNATIONAL EMPLOYEE & CONTRACTOR PAYMENTS",
      titleWidth: 600,
      title: "Paying your international team should be the easy part",
      lead: [
        "Coordinate employee and contractor payments across supported countries and currencies without relying on disconnected payment records.",
      ],
      actions: [
        {
          label: "Explore International Payments",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Cross-Border Salary Payments",
          text: "Coordinate international salary payments through supported payment providers.",
        },
        {
          icon: "i2f6721",
          title: "Contractor Payments",
          text: "Prepare and manage payments for international contractors.",
        },
        {
          icon: "i2f6721",
          title: "Local Currency Payouts",
          text: "Support payments in eligible recipients' local currencies.",
        },
        {
          icon: "i2f6721",
          title: "Payment Methods",
          text: "Manage supported bank account and payout details.",
        },
        {
          icon: "i2f6721",
          title: "Bulk Payment Processing",
          text: "Organise multiple payment instructions within a payroll cycle.",
        },
        {
          icon: "i2f6721",
          title: "Payment Status & History",
          text: "Track payment instructions, outcomes and transaction records.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / International Employee & Contractor Payments",
        flat: false,
        badge: "Demo data",
        tabs: ["Select Recipients", "Review Currencies", "Confirm Details", "Authorise"],
        panes: [
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Select Recipients",
                  state: "on",
                },
                {
                  label: "Review Currencies",
                  state: "todo",
                },
                {
                  label: "Confirm Details",
                  state: "todo",
                },
                {
                  label: "Authorise",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Amara Nwosu",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Prepared",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Select Recipients",
                  state: "done",
                },
                {
                  label: "Review Currencies",
                  state: "on",
                },
                {
                  label: "Confirm Details",
                  state: "todo",
                },
                {
                  label: "Authorise",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Finance team",
                  total: false,
                },
                {
                  label: "Status",
                  value: "In review",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Select Recipients",
                  state: "done",
                },
                {
                  label: "Review Currencies",
                  state: "done",
                },
                {
                  label: "Confirm Details",
                  state: "on",
                },
                {
                  label: "Authorise",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "CFO",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Awaiting approval",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Select Recipients",
                  state: "done",
                },
                {
                  label: "Review Currencies",
                  state: "done",
                },
                {
                  label: "Confirm Details",
                  state: "done",
                },
                {
                  label: "Authorise",
                  state: "on",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Payments desk",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Ready",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "MULTI-CURRENCY PAYROLL",
      titleWidth: 600,
      title: "Work across currencies without losing track of costs",
      lead: [
        "Give finance teams a clearer view of payroll amounts, exchange rates and payment obligations across different currencies.",
      ],
      actions: [
        {
          label: "Explore Multi-Currency Payroll",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Multi-Currency Compensation",
          text: "Maintain payroll records in the relevant currencies.",
        },
        {
          icon: "i471246",
          title: "Exchange Rate Visibility",
          text: "Review applicable conversion rates before payment authorisation.",
        },
        {
          icon: "ie80c45",
          title: "Currency Conversion",
          text: "Support eligible conversions through integrated payment providers.",
        },
        {
          icon: "i44f264",
          title: "Payment Cost Transparency",
          text: "Present relevant transaction fees and currency conversion costs.",
        },
        {
          icon: "i149ad4",
          title: "Currency-Based Reporting",
          text: "Review payroll obligations and payments by currency.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Multi-Currency Payroll",
        flat: false,
        badge: "Demo data",
        tabs: ["USD → NGN", "USD → KES", "GBP → GHS"],
        panes: [
          [
            {
              kind: "fx",
              lines: [
                { label: "Estimated fee", value: "1.0%" },
                { label: "Arrives", value: "1–2 business days" },
              ],
              note: "Example figures only.",
              send: {
                label: "You send",
                value: "$2,500.00",
                currency: "USD",
              },
              rate: "1 USD = 1,540.00 NGN",
              rateNote: "example rate",
              get: {
                label: "Recipient gets",
                value: "≈ NGN 3,811,500",
              },
            },
          ],
          [
            {
              kind: "fx",
              lines: [
                { label: "Estimated fee", value: "1.0%" },
                { label: "Arrives", value: "1–2 business days" },
              ],
              note: "Example figures only.",
              send: {
                label: "You send",
                value: "$2,500.00",
                currency: "USD",
              },
              rate: "1 USD = 129.40 KES",
              rateNote: "example rate",
              get: {
                label: "Recipient gets",
                value: "≈ KES 320,265",
              },
            },
          ],
          [
            {
              kind: "fx",
              lines: [
                { label: "Estimated fee", value: "1.0%" },
                { label: "Arrives", value: "1–2 business days" },
              ],
              note: "Example figures only.",
              send: {
                label: "You send",
                value: "£2,500.00",
                currency: "GBP",
              },
              rate: "1 GBP = 15.20 GHS",
              rateNote: "example rate",
              get: {
                label: "Recipient gets",
                value: "≈ GHS 37,620",
              },
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      footnote:
        "Supported calculations, filing and remittance functionality will be confirmed per jurisdiction before launch.",
      tone: "cream",
      eyebrow: "STATUTORY COMPLIANCE & REMITTANCES",
      titleWidth: 600,
      title: "Keep statutory obligations from becoming a payroll burden",
      lead: [
        "Organise payroll deductions, reporting requirements and remittance activities with clearer records and better oversight.",
      ],
      actions: [
        {
          label: "Explore Statutory Compliance",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Statutory Payroll Deductions",
          text: "Configure applicable employee and employer payroll deductions.",
        },
        {
          icon: "i2f6721",
          title: "Tax & Contribution Records",
          text: "Maintain relevant tax, pension and social contribution information.",
        },
        {
          icon: "i2f6721",
          title: "Country-Specific Payroll Rules",
          text: "Apply supported payroll configurations for relevant jurisdictions.",
        },
        {
          icon: "i2f6721",
          title: "Remittance Tracking",
          text: "Keep records of statutory obligations, due dates and payment status.",
        },
        {
          icon: "i2f6721",
          title: "Compliance Documentation",
          text: "Organise payroll reports, supporting records and remittance evidence.",
        },
        {
          icon: "i2f6721",
          title: "Compliance Reporting",
          text: "Prepare information for internal reviews and statutory reporting.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Statutory Compliance & Remittances",
        flat: false,
        badge: "Demo data",
        tabs: ["Pending", "Submitted", "Completed"],
        panes: [
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Employment letter",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "NG",
                  color: "#0B5224",
                  title: "PAYE tax",
                  sub: "NG · Oct 2026 · due 10 Nov",
                  pill: {
                    text: "Submitted",
                    tone: "y",
                  },
                },
                {
                  initials: "NG",
                  color: "#55834C",
                  title: "Pension contribution",
                  sub: "NG · Oct 2026 · due 7 Nov",
                  pill: {
                    text: "Submitted",
                    tone: "y",
                  },
                },
                {
                  initials: "KE",
                  color: "#C88D14",
                  title: "NSSF",
                  sub: "KE · Oct 2026 · due 9 Nov",
                  pill: {
                    text: "Submitted",
                    tone: "y",
                  },
                },
                {
                  initials: "GH",
                  color: "#2F5F2C",
                  title: "SSNIT",
                  sub: "GH · Oct 2026 · due 14 Nov",
                  pill: {
                    text: "Submitted",
                    tone: "y",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Employment letter",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "PAYROLL APPROVALS & AUDIT RECORDS",
      titleWidth: 600,
      title: "Keep every payroll decision accountable",
      lead: [
        "Give authorised HR and finance teams a structured way to review international payroll, approve payments and maintain reliable records.",
      ],
      actions: [
        {
          label: "Explore Payroll Controls",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i24bf81",
          title: "Role-Based Payroll Access",
          text: "Control access to sensitive payroll and payment information.",
        },
        {
          icon: "i07e3e0",
          title: "Payroll Approval Workflows",
          text: "Route payroll records and payments to authorised reviewers.",
        },
        {
          icon: "i44f264",
          title: "Payment Authorisation",
          text: "Keep payment instructions subject to required approvals.",
        },
        {
          icon: "ibb9987",
          title: "Audit Trails",
          text: "Maintain records of payroll changes, reviews and decisions.",
        },
        {
          icon: "i2f6721",
          title: "Payroll Reconciliation",
          text: "Compare payment records with approved payroll information.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Payroll Approvals & Audit Records",
        flat: false,
        badge: "Demo data",
        tabs: ["Payroll Prepared", "Finance Review", "Payment Authorisation", "Reconciliation"],
        panes: [
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "on",
                },
                {
                  label: "Finance Review",
                  state: "todo",
                },
                {
                  label: "Payment Authorisation",
                  state: "todo",
                },
                {
                  label: "Reconciliation",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Amara Nwosu",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Prepared",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "on",
                },
                {
                  label: "Payment Authorisation",
                  state: "todo",
                },
                {
                  label: "Reconciliation",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Finance team",
                  total: false,
                },
                {
                  label: "Status",
                  value: "In review",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "done",
                },
                {
                  label: "Payment Authorisation",
                  state: "on",
                },
                {
                  label: "Reconciliation",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "CFO",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Awaiting approval",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "done",
                },
                {
                  label: "Payment Authorisation",
                  state: "done",
                },
                {
                  label: "Reconciliation",
                  state: "on",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Payments desk",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Ready",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "GLOBAL PAYROLL REPORTING",
      titleWidth: 600,
      title: "See what your global workforce costs, in one view",
      lead: [
        "Understand payroll expenses across countries, currencies and departments without piecing together reports from different systems.",
      ],
      actions: [
        {
          label: "Explore Payroll Reporting",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Global Payroll Overview",
          text: "Review total payroll obligations across supported regions.",
        },
        {
          icon: "i149ad4",
          title: "Country & Regional Reports",
          text: "Compare employee payroll costs by location.",
        },
        {
          icon: "i24cfea",
          title: "Currency-Based Reports",
          text: "Understand payroll amounts across different currencies.",
        },
        {
          icon: "i66f7a7",
          title: "Payment & Remittance History",
          text: "Access relevant transaction and statutory records.",
        },
        {
          icon: "i5b37d4",
          title: "Payroll Cost Trends",
          text: "Monitor changes in workforce payroll expenses over time.",
        },
        {
          icon: "ia59cf3",
          title: "Exportable Payroll Reports",
          text: "Prepare payroll summaries for internal reporting and reconciliation.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Global Payroll Reporting",
        flat: false,
        badge: "Demo data",
        tabs: ["By Country", "Monthly Trend"],
        panes: [
          [
            {
              kind: "bars",
              items: [
                {
                  label: "Nigeria",
                  value: "46%",
                  percent: 46,
                },
                {
                  label: "Kenya",
                  value: "22%",
                  percent: 22,
                },
                {
                  label: "Ghana",
                  value: "18%",
                  percent: 18,
                },
                {
                  label: "South Africa",
                  value: "14%",
                  percent: 14,
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Total payroll",
                  value: "₦48.2m",
                  delta: "+3.2%",
                },
                {
                  label: "Avg. salary",
                  value: "₦612k",
                  delta: "",
                },
              ],
            },
            {
              kind: "chart",
              cols: [
                {
                  label: "May",
                  height: 79,
                },
                {
                  label: "Jun",
                  height: 85,
                },
                {
                  label: "Jul",
                  height: 83,
                },
                {
                  label: "Aug",
                  height: 92,
                },
                {
                  label: "Sep",
                  height: 96,
                },
                {
                  label: "Oct",
                  height: 100,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "ecosystem",
      tone: "white",
      eyebrow: "CONNECTED GLOBAL WORKFORCE MANAGEMENT",
      titleWidth: 900,
      title: "Your international payroll should work with the rest of your business",
      leadWidth: 720,
      lead: [
        "Keep payroll connected to the employee information, workforce processes and global employment services that support your organisation.",
      ],
      align: "center",
      hub: {
        title: "Cavaliers OS",
        sub: "WORK",
      },
      nodes: [
        {
          icon: "i893406",
          title: "HRIS & Employee Management",
          text: "Maintain employee information and employment records.",
          href: "/hr-employee",
        },
        {
          icon: "ibb9987",
          title: "Payroll & Compensation Management",
          text: "Manage salaries, allowances, deductions and local payroll processes.",
          href: "/hr-payroll",
        },
        {
          icon: "i66f7a7",
          title: "Time, Attendance & Leave",
          text: "Use relevant approved attendance and leave information.",
          href: "/hr-time",
        },
        {
          icon: "id89e2e",
          title: "Employee Benefits & Financial Wellness",
          text: "Connect relevant employee benefits and compensation arrangements.",
          href: "/hr",
        },
        {
          icon: "i24cfea",
          title: "Employer of Record (EOR)",
          text: "Explore employment solutions for hiring in countries where you do not have a local entity.",
          href: "/eor",
        },
        {
          icon: "icd4dbc",
          title: "Managed Workforce & Outsourcing",
          text: "Support payroll coordination for eligible managed workforce arrangements.",
          href: "/outsourcing",
        },
      ],
      columns: 6,
      action: {
        label: "Explore Global Workforce Solutions",
        href: "/eor",
        variant: "green",
      },
    },
    {
      type: "split",
      tone: "cream",
      titleWidth: 1240,
      title: "Questions about global payroll & workforce compliance",
      lead: ["Can’t find what you’re looking for? Our team is happy to help."],
      actions: [
        {
          label: "Contact Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      side: {
        kind: "faq",
        items: [
          {
            q: "What is global payroll management?",
            a: [
              "Global payroll management involves organising and processing employee compensation across different countries, currencies and payroll requirements.",
            ],
          },
          {
            q: "Can Cavaliers OS manage payroll across multiple countries?",
            a: [
              "Multi-country payroll management is part of the proposed solution. Availability will depend on supported jurisdictions and implementation.",
            ],
          },
          {
            q: "Can I pay international employees in their local currencies?",
            a: [
              "Local currency payouts are a planned capability, subject to supported countries, currencies and payment providers.",
            ],
          },
          {
            q: "Can I pay international contractors?",
            a: [
              "The proposed international payments solution includes contractor payment workflows, subject to applicable regulations and provider availability.",
            ],
          },
          {
            q: "Does Cavaliers OS support currency conversion?",
            a: [
              "Currency conversion is intended to be available through supported payment integrations. Exchange rates and fees depend on the provider and transaction.",
            ],
          },
          {
            q: "Can Cavaliers OS help manage statutory deductions?",
            a: [
              "The proposed compliance solution supports configurable statutory deduction records and relevant payroll reporting.",
            ],
          },
          {
            q: "Does Cavaliers OS automatically remit taxes and pension contributions?",
            a: [
              "Automatic remittances would depend on the jurisdictions, approved integrations and services implemented.",
            ],
          },
          {
            q: "Can I manage international payroll without opening local entities?",
            a: [
              "Payroll management and the legal ability to employ workers are separate matters. Businesses may need a local entity or an Employer of Record arrangement, depending on the country and employment model.",
            ],
          },
          {
            q: "Can global payroll connect with employee records?",
            a: [
              "The proposed solution is designed to work with Cavaliers OS HRIS, compensation management and other workforce products.",
            ],
          },
          {
            q: "How much does global payroll cost?",
            a: [
              "Pricing will depend on the countries, workforce size, payment requirements and services selected. Contact the Cavaliers OS team for a tailored proposal.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      eyebrow: "REQUEST A DEMO",
      points: [
        "Discuss the countries where your team works.",
        "Explore payroll and payment requirements.",
        "Understand suitable workforce and compliance arrangements.",
      ],
      titleWidth: 560,
      title: "Let's make managing international payroll easier",
      lead: [
        "Tell us where your team works and what you need help managing. We'll discuss the payroll, payment and compliance solutions relevant to your organisation.",
      ],
      side: {
        kind: "form",
        form: {
          rows: [
            [
              {
                name: "name",
                label: "Full name",
                kind: "text",
                placeholder: "Ada Okafor",
                required: true,
              },
              {
                name: "email",
                label: "Work email",
                kind: "email",
                placeholder: "you@company.com",
                required: true,
              },
            ],
            [
              {
                name: "company",
                label: "Company name",
                kind: "text",
                placeholder: "Your company",
                required: true,
              },
              {
                name: "wsize",
                label: "Company size",
                kind: "select",
                required: true,
                options: ["1–10", "11–50", "51–200", "201–500", "501–1,000", "1,000+"],
              },
            ],
            [
              {
                name: "country",
                label: "Country",
                kind: "text",
                placeholder: "e.g. Nigeria",
                required: true,
              },
              {
                name: "wsol",
                label: "Solutions of interest",
                kind: "select",
                required: true,
                options: [
                  "Global Payroll",
                  "International Payments",
                  "Statutory Compliance",
                  "Employer of Record",
                  "Complete Global Workforce",
                ],
              },
            ],
            [
              {
                name: "wmsg",
                label: "Additional information",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us what you’d like to improve…",
              },
            ],
          ],
          consent: {
            text: "I agree to the Privacy Policy and to be contacted about my request.",
            link: {
              label: "Privacy Policy",
              href: "/privacy",
            },
          },
          submit: "Request a Demo",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "cta",
      title: "Pay people in different countries without the paperwork",
      lead: [
        "Bring your international payroll, payments and workforce records together with Cavaliers OS.",
      ],
      actions: [
        {
          label: "Explore Global Workforce Solutions",
          href: "/eor",
          variant: "yellow",
        },
        {
          label: "Contact Sales",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
