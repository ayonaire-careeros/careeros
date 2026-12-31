import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pricing",
  template: "employer-solution",
  title: "Pricing",
  description: "Pricing for Cavaliers OS products.",
  blocks: [
    {
      type: "hero",
      variant: "center",
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Pricing",
        },
      ],
      title: "Pricing",
      lead: "Every product is available on its own. Start small, add more as you grow, and bundle when it saves you money.",
      actions: [],
      chips: ["No setup fees", "Cancel anytime", "Volume discounts"],
    },
    {
      type: "tabbed",
      pad: { bottom: 64 },
      tone: "white",
      tabs: [
        {
          label: "Hiring",
          blocks: [
            {
              type: "cards",
              tone: "white",
              columns: 3,
              layout: "grid",
              cards: [
                {
                  title: "Single post",
                  plan: true,
                  text: "One job, live for 30 days.",
                  list: ["Standard listing", "Applicant tracking", "AI description writer"],
                  price: {
                    amount: "$49",
                    note: "/month",
                    yearly: "$39",
                  },
                  action: {
                    label: "Post a Job",
                    href: "/post-job",
                    variant: "outline",
                  },
                },
                {
                  title: "Growth",
                  plan: true,
                  text: "For teams hiring every month.",
                  list: [
                    "Up to 10 active jobs",
                    "Targeted promotion",
                    "Employer brand page",
                    "Match scores",
                  ],
                  price: {
                    amount: "$199",
                    note: "/month",
                    yearly: "$159",
                  },
                  tag: "Most popular",
                  featured: true,
                  action: {
                    label: "Choose Growth",
                    href: "/post-job",
                    variant: "yellow",
                  },
                },
                {
                  title: "Scale",
                  plan: true,
                  text: "For high-volume hiring.",
                  list: [
                    "Unlimited jobs",
                    "Featured placements",
                    "Team collaboration",
                    "Priority support",
                  ],
                  price: {
                    amount: "$499",
                    note: "/month",
                    yearly: "$399",
                  },
                  action: {
                    label: "Talk to Sales",
                    href: "/contact",
                    variant: "outline",
                  },
                },
              ],
              titleWidth: 860,
              title: "Job advertising plans",
              lead: ["Pay per post or save with a monthly plan."],
              align: "center",
              billing: true,
            },
          ],
        },
        {
          label: "Job search",
          blocks: [
            {
              type: "aiPlans",
              footer: {
                note: "Monthly allowances reset every month, including on yearly plans. Browsing jobs, viewing saved jobs and updating an application’s status never use AI credits.",
                links: [
                  {
                    label: "See every Job Search OS feature and plan →",
                    href: "/job-search-os#pricing",
                  },
                ],
              },
              tone: "white",
              eyebrow: "JOB SEARCH OS PRICING",
              title: "Find the right plan for your job search",
              lead: [
                "From finding opportunities to managing applications and preparing for interviews, choose the support that works for you.",
              ],
              strip: {
                title: "Custom Job OS",
                text: "Tailored packages for career centres, academies, universities and organisations supporting many job seekers.",
                actions: [
                  {
                    label: "Build a custom package",
                    href: "/job-search-os#custom-job-os",
                    variant: "outline",
                  },
                ],
              },
              plans: [
                {
                  name: "Free",
                  price: {
                    monthly: "$0",
                    note: "forever",
                  },
                  desc: "Start your job search with discovery, basic matching and application tracking.",
                  features: [
                    {
                      text: "Job discovery",
                    },
                    {
                      text: "5 AI matches / month",
                    },
                    {
                      text: "Save up to 10 jobs",
                    },
                    {
                      text: "Track 5 applications",
                    },
                    {
                      text: "1 free résumé build",
                    },
                    {
                      text: "Basic job alerts",
                    },
                  ],
                  cta: {
                    label: "Start Free",
                    href: "/get-started",
                    variant: "outline",
                  },
                },
                {
                  name: "Job Search Pro",
                  price: {
                    monthly: "$9",
                    note: "/month",
                    yearly: "$7.20",
                  },
                  billed: {
                    monthly: "Billed monthly",
                    yearly: "Billed $86.40 yearly",
                  },
                  desc: "Search smarter. Stay organised. Find more relevant roles and keep every application on track.",
                  features: [
                    {
                      text: "Unlimited job browsing",
                    },
                    {
                      text: "50 AI matches / month",
                    },
                    {
                      text: "Unlimited saved jobs",
                    },
                    {
                      text: "Unlimited application tracking",
                    },
                    {
                      text: "20 AI preparation uses / month",
                    },
                    {
                      text: "Follow-up reminders",
                    },
                    {
                      text: "Job search analytics",
                    },
                  ],
                  cta: {
                    label: "Get Pro",
                    request: {
                      kind: "pro",
                      name: "Job Search Pro",
                      title: "Get Job Search Pro",
                      text: "Choose how you’d like to pay. Your monthly allowances reset every month.",
                      monthly: "$9",
                      yearly: "$86.40",
                    },
                    href: "/get-started",
                    variant: "yellow",
                  },
                  popular: true,
                  tag: "Most popular",
                },
                {
                  name: "Complete Job OS",
                  price: {
                    monthly: "$19",
                    note: "/month",
                    yearly: "$15.20",
                  },
                  billed: {
                    monthly: "Billed monthly",
                    yearly: "Billed $182.40 yearly",
                  },
                  desc: "Manage your entire job search, with advanced AI help, application workflows and deeper insights.",
                  features: [
                    {
                      text: "Everything in Pro",
                    },
                    {
                      text: "200 AI matches / month",
                    },
                    {
                      text: "60 AI preparation uses / month",
                    },
                    {
                      text: "Application queue",
                    },
                    {
                      text: "Permitted assisted applications",
                    },
                    {
                      text: "Interview & offer tracking",
                    },
                    {
                      text: "Advanced analytics",
                    },
                  ],
                  cta: {
                    label: "Get Complete",
                    request: {
                      kind: "pro",
                      name: "Complete Job OS",
                      title: "Get Complete Job OS",
                      text: "Choose how you’d like to pay. Your monthly allowances reset every month.",
                      monthly: "$19",
                      yearly: "$182.40",
                    },
                    href: "/get-started",
                    variant: "outline",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "AI career agents",
          blocks: [
            {
              type: "aiPlans",
              footer: {
                links: [{ label: "See plans for each AI category →", href: "/ai-pricing" }],
              },
              tone: "white",
              eyebrow: "COMPLETE AI CAREER SUITE",
              title: "AI career agent plans",
              lead: [
                "Start free, add a single category for $9 a month, or get all six with the Complete Suite.",
              ],
              plans: [
                {
                  name: "Free",
                  price: {
                    monthly: "$0",
                    note: "forever",
                  },
                  desc: "For trying Cavaliers OS AI.",
                  features: [
                    {
                      text: "One free résumé build",
                    },
                    {
                      text: "Basic career resources",
                    },
                    {
                      text: "PDF résumé export",
                    },
                  ],
                  cta: {
                    label: "Start Free",
                    href: "/get-started",
                    variant: "outline",
                  },
                },
                {
                  name: "Complete Suite",
                  price: {
                    monthly: "$29",
                    note: "/month",
                    yearly: "$23.20",
                  },
                  billed: {
                    monthly: "Billed monthly",
                    yearly: "Billed $278.40 yearly",
                  },
                  desc: "Every AI category under one subscription.",
                  features: [
                    {
                      text: "All 6 AI categories",
                    },
                    {
                      text: "5 uses per feature, every month",
                    },
                    {
                      text: "All 90 AI career tools",
                    },
                    {
                      text: "One subscription",
                    },
                  ],
                  cta: {
                    label: "Get Complete",
                    request: {
                      kind: "pro",
                      name: "Complete AI Career Suite",
                      title: "Get the Complete Suite",
                      text: "5 uses of every AI career tool across all six categories, every month.",
                      monthly: "$29",
                      yearly: "$278.40",
                    },
                    href: "/get-started",
                    variant: "yellow",
                  },
                  popular: true,
                  tag: "Best value",
                },
                {
                  name: "Custom",
                  price: {
                    monthly: "Let’s talk",
                    note: "tailored pricing",
                  },
                  desc: "For heavy users, teams and organisations.",
                  features: [
                    {
                      text: "Tailored pricing",
                    },
                    {
                      text: "All 6 categories",
                    },
                    {
                      text: "Higher usage limits",
                    },
                    {
                      text: "Human coaching options",
                    },
                    {
                      text: "Teams & organisations",
                    },
                  ],
                  cta: {
                    label: "Contact Sales",
                    request: { kind: "custom", name: "Complete AI Career Suite" },
                    href: null,
                    variant: "outline",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "HR platform",
          blocks: [
            {
              type: "cards",
              footer: {
                note: "Per employee per month. 14-day free trial, no card required.",
                center: true,
              },
              tone: "white",
              columns: 3,
              layout: "grid",
              cards: [
                {
                  title: "Core HR",
                  plan: true,
                  text: "Records, self-service and workflows.",
                  list: [
                    "HRIS & Employee Management",
                    "Time, Attendance & Leave",
                    "Employee self-service",
                  ],
                  price: {
                    amount: "$4",
                    note: "/month",
                    yearly: "$3.20",
                  },
                  action: {
                    label: "Start Free Trial",
                    href: "/get-started",
                    variant: "outline",
                  },
                },
                {
                  title: "People Platform",
                  plan: true,
                  text: "The full HR suite.",
                  list: [
                    "All 8 products",
                    "Automations across products",
                    "Analytics & reporting",
                    "Priority support",
                  ],
                  price: {
                    amount: "$12",
                    note: "/month",
                    yearly: "$9.60",
                  },
                  tag: "Most popular",
                  featured: true,
                  action: {
                    label: "Start Free Trial",
                    href: "/get-started",
                    variant: "yellow",
                  },
                },
                {
                  title: "Enterprise",
                  plan: true,
                  text: "For large and multi-country teams.",
                  list: [
                    "Everything in People Platform",
                    "Global payroll & compliance",
                    "SSO, audit and custom roles",
                    "Dedicated success team",
                  ],
                  price: {
                    amount: "Custom",
                    note: "",
                  },
                  action: {
                    label: "Talk to Sales",
                    href: "/contact",
                    variant: "outline",
                  },
                },
              ],
              titleWidth: 860,
              title: "Platform pricing",
              lead: ["Pick individual products, or bundle the platform and save."],
              align: "center",
              billing: true,
            },
          ],
        },
        {
          label: "Projects",
          blocks: [
            {
              type: "cards",
              tone: "white",
              columns: 3,
              layout: "grid",
              cards: [
                {
                  title: "Single project",
                  plan: true,
                  text: "Lifetime access to one project.",
                  list: ["Full walkthrough", "Code & datasets", "One review"],
                  price: {
                    amount: "$29",
                    note: "/month",
                    yearly: "$29",
                  },
                  action: {
                    label: "Choose a Project",
                    href: "/projects",
                    variant: "outline",
                  },
                },
                {
                  title: "Specialisation",
                  plan: true,
                  text: "Every project in one specialisation.",
                  list: [
                    "All projects in your track",
                    "Live walkthroughs",
                    "Reviews on every submission",
                  ],
                  price: {
                    amount: "$19",
                    note: "/month",
                    yearly: "$15",
                  },
                  tag: "Most popular",
                  featured: true,
                  action: {
                    label: "Choose Specialisation",
                    href: "/get-started",
                    variant: "yellow",
                  },
                },
                {
                  title: "Complete library",
                  plan: true,
                  text: "Every project, every specialisation.",
                  list: [
                    "20 specialisations",
                    "All new releases",
                    "Priority reviews",
                    "Portfolio integration",
                  ],
                  price: {
                    amount: "$39",
                    note: "/month",
                    yearly: "$31",
                  },
                  action: {
                    label: "Get Everything",
                    href: "/get-started",
                    variant: "outline",
                  },
                },
              ],
              titleWidth: 860,
              title: "Learn your way",
              lead: ["Individual project → specialisation library → complete subscription."],
              align: "center",
              billing: true,
            },
          ],
        },
      ],
    },
    {
      type: "table",
      tone: "white",
      titleWidth: 720,
      title: "Hiring services at a glance",
      head: ["Service", "Best for", "Pricing model", "Typical timeline"],
      rows: [
        [
          "Job advertising",
          "Volume and visibility",
          "Per post or monthly plan",
          "Live in 24 hours",
        ],
        [
          "Talent search & recruitment",
          "Key and hard-to-fill roles",
          "Success fee or retained",
          "Shortlist in 7–14 days",
        ],
        [
          "Freelancer marketplace",
          "Projects and contracts",
          "Platform fee on contracts",
          "Introductions in 48 hours",
        ],
        ["Dedicated teams", "Long-term capacity", "Monthly per team member", "Team in 2–4 weeks"],
        [
          "Employer of Record",
          "Hiring across borders",
          "Monthly per employee",
          "Onboarded in 5–10 days",
        ],
      ],
    },
    {
      type: "split",
      tone: "white",
      title: "Questions, answered",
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
            q: "Are prices in US dollars?",
            a: ["Yes, by default. Local-currency billing is available in supported countries."],
          },
          {
            q: "Is there a free trial?",
            a: ["HR platform plans include a 14-day trial. Many career tools have a free tier."],
          },
          {
            q: "Can I change plans later?",
            a: [
              "Yes. Upgrade, downgrade or cancel at any time. Changes apply from your next billing period.",
            ],
          },
          {
            q: "Do you offer discounts?",
            a: [
              "Yearly billing saves 20%. We also offer discounts for startups, NGOs and education partners.",
            ],
          },
          {
            q: "Which payment methods do you accept?",
            a: ["Cards and bank transfer. Local payment methods are available in some countries."],
          },
          {
            q: "Can I cancel my subscription?",
            a: ["Yes. Subscriptions stop renewing at the end of the current billing period."],
          },
          {
            q: "Do you offer refunds?",
            a: [
              "Refunds follow our refund policy and applicable law. Contact support and we’ll help.",
            ],
          },
          {
            q: "Can I buy just one product?",
            a: ["Yes. Every product is priced and available on its own."],
          },
          {
            q: "Do you offer custom pricing for larger teams?",
            a: ["Yes. Contact us for enterprise or multi-product pricing."],
          },
          {
            q: "Are there extra fees I should know about?",
            a: [
              "Each plan lists what’s included. We’ll always tell you about any additional costs before you buy.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Need a custom quote?",
      lead: [
        "For larger teams, multi-country hiring or bundles, we’ll put together a plan that fits.",
      ],
      actions: [
        {
          label: "Talk to Sales",
          href: "/contact",
          variant: "yellow",
        },
        {
          label: "Get Started",
          href: "/get-started",
          variant: "ghost",
        },
      ],
    },
  ],
};
