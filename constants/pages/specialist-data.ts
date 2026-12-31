import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "specialist-data",
  template: "talent-category",
  title: "Data Talent Recruitment",
  description: "Data talent recruitment.",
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
          label: "Roles We Source For",
          href: "/roles",
        },
        {
          label: "Data Talent Recruitment",
        },
      ],
      title: "Hire data people who turn numbers into **decisions**",
      lead: "Analysts, scientists and engineers who can model, build and explain, screened on real-world problems.",
      actions: [
        {
          label: "Hire Data Talent",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Browse Profiles",
          href: "/browse-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/data.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 94,
          rows: [
            {
              title: "Senior Data Engineer",
              sub: "8 yrs · Accra",
              score: "95%",
            },
            {
              title: "Analytics Engineer",
              sub: "5 yrs · Remote",
              score: "92%",
            },
            {
              title: "Data Scientist",
              sub: "6 yrs · Cape Town",
              score: "89%",
            },
          ],
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "Data Analysts",
        "Data Scientists",
        "Data Engineers",
        "Analytics Engineers",
        "BI Developers",
        "Heads of Data",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          num: "01",
          title: "Demand outpaces supply",
          tint: true,
          text: "Experienced data professionals get several offers at once.",
        },
        {
          num: "02",
          title: "Hard to assess",
          tint: true,
          text: "Titles vary wildly. Without expert screening, it’s easy to hire the wrong level.",
        },
        {
          num: "03",
          title: "Generic recruiters miss the nuance",
          tint: true,
          text: "You need people who understand the work to find the right fit.",
        },
      ],
      titleWidth: 720,
      title: "Why data hiring is so hard",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i99789d",
          title: "Specialist recruiters",
          text: "Recruiters who know data work inside out.",
        },
        {
          icon: "idfb441",
          title: "Technical screening",
          text: "Practical assessments reviewed by practitioners.",
        },
        {
          icon: "i7b79ad",
          title: "Vetted shortlists",
          text: "Only candidates who meet your bar.",
        },
        {
          icon: "id89e2e",
          title: "Flexible engagement",
          text: "Full-time, contract or embedded teams.",
        },
        {
          icon: "iecd9a7",
          title: "Global reach",
          text: "Talent across Africa and remote-ready worldwide.",
        },
        {
          icon: "ide41bc",
          title: "Hiring support",
          text: "Offer, negotiation and onboarding help.",
        },
      ],
      titleWidth: 720,
      title: "What you get",
    },
    {
      type: "cards",
      backdrop: true,
      tone: "white",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i149ad4",
          title: "Analytics",
          list: ["SQL and data modelling", "Dashboards and storytelling", "Experimentation"],
        },
        {
          icon: "i720570",
          title: "Data engineering",
          list: ["Pipelines and orchestration", "Warehouses and lakehouses", "Data quality"],
        },
        {
          icon: "ic6f087",
          title: "Data science",
          list: ["Statistics and forecasting", "ML for business problems", "Causal inference"],
        },
        {
          icon: "ia1aaca",
          title: "Leadership",
          list: ["Data strategy", "Team building", "Governance"],
        },
      ],
      titleWidth: 720,
      title: "Skills we assess",
    },
    {
      type: "split",
      tone: "cream",
      title: "Hire data talent",
      lead: ["Tell us about the role and we’ll send a plan within one business day."],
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
                name: "role",
                label: "Role you’re hiring for",
                kind: "text",
                placeholder: "e.g. Senior ML Engineer",
                required: true,
              },
            ],
            [
              {
                name: "when",
                label: "When do you need to start?",
                kind: "select",
                required: true,
                options: ["Immediately", "Within 30 days", "In 1–3 months", "Just exploring"],
              },
              {
                name: "budget",
                label: "Budget range",
                kind: "select",
                required: true,
                options: [
                  "Under $2,000",
                  "$2,000–$10,000",
                  "$10,000–$50,000",
                  "$50,000+",
                  "Not sure yet",
                ],
              },
            ],
            [
              {
                name: "msg",
                label: "How can we help?",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us a little about what you need…",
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
          submit: "Request a Shortlist",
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
      title: "Build your data team with confidence",
      lead: ["Specialist search, vetted shortlists, fast."],
      actions: [
        {
          label: "Start Hiring",
          href: "#apply",
          variant: "yellow",
        },
        {
          label: "See All Roles",
          href: "/roles",
          variant: "ghost",
        },
      ],
    },
  ],
};
