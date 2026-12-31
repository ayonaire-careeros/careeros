import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "specialist-product",
  template: "talent-category",
  title: "Product Talent Recruitment",
  description: "Product talent recruitment.",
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
          label: "Product Talent Recruitment",
        },
      ],
      title: "Product people who build what **users actually need**",
      lead: "Product managers, designers and researchers who combine judgement, craft and evidence.",
      actions: [
        {
          label: "Hire Product Talent",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Browse Profiles",
          href: "/browse-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/eng.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 94,
          rows: [
            {
              title: "Senior Product Manager",
              sub: "8 yrs · Lagos",
              score: "94%",
            },
            {
              title: "Product Designer",
              sub: "6 yrs · Remote",
              score: "92%",
            },
            {
              title: "UX Researcher",
              sub: "4 yrs · Nairobi",
              score: "88%",
            },
          ],
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "Product Managers",
        "Product Designers",
        "UX Researchers",
        "Product Analysts",
        "Product Marketing",
        "Heads of Product",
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
          text: "Experienced product professionals get several offers at once.",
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
      title: "Why product hiring is so hard",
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
          text: "Recruiters who know product work inside out.",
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
          icon: "i7595b6",
          title: "Product management",
          list: ["Discovery and prioritisation", "Roadmaps and outcomes", "Stakeholder management"],
        },
        {
          icon: "icfb6f0",
          title: "Design",
          list: ["Interaction and visual design", "Design systems", "Prototyping"],
        },
        {
          icon: "i99789d",
          title: "Research",
          list: ["User interviews", "Usability testing", "Synthesis"],
        },
        {
          icon: "i149ad4",
          title: "Analytics",
          list: ["Funnels and metrics", "Experiment design", "Insight to action"],
        },
      ],
      titleWidth: 720,
      title: "Skills we assess",
    },
    {
      type: "split",
      tone: "cream",
      title: "Hire product talent",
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
      title: "Build your product team with confidence",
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
