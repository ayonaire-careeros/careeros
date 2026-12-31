import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "specialist-engineering",
  template: "talent-category",
  title: "Engineering Talent Recruitment",
  description: "Engineering talent recruitment.",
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
          label: "Engineering Talent Recruitment",
        },
      ],
      title: "Engineers who write code your team **will thank you for**",
      lead: "Backend, frontend, mobile, cloud and security engineers, assessed on real code and system design.",
      actions: [
        {
          label: "Hire Engineering Talent",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Browse Profiles",
          href: "/browse-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/dev.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 94,
          rows: [
            {
              title: "Senior Backend Engineer",
              sub: "9 yrs · Remote",
              score: "95%",
            },
            {
              title: "DevOps Engineer",
              sub: "6 yrs · Johannesburg",
              score: "91%",
            },
            {
              title: "Mobile Engineer",
              sub: "5 yrs · Kigali",
              score: "88%",
            },
          ],
        },
      ],
    },
    {
      type: "marquee",
      items: ["Backend", "Frontend", "Full-Stack", "Mobile", "DevOps", "Cloud", "Security", "QA"],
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
          text: "Experienced engineering professionals get several offers at once.",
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
      title: "Why engineering hiring is so hard",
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
          text: "Recruiters who know engineering work inside out.",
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
          icon: "i7b79ad",
          title: "Backend",
          list: ["APIs and system design", "Databases and performance", "Distributed systems"],
        },
        {
          icon: "i471246",
          title: "Frontend & mobile",
          list: [
            "React, Next.js and TypeScript",
            "Flutter and React Native",
            "Accessibility and performance",
          ],
        },
        {
          icon: "i7f7c37",
          title: "Infrastructure",
          list: ["Cloud architecture", "Kubernetes and IaC", "Observability"],
        },
        {
          icon: "i24bf81",
          title: "Security",
          list: ["Application security", "Cloud security", "Incident response"],
        },
      ],
      titleWidth: 720,
      title: "Skills we assess",
    },
    {
      type: "split",
      tone: "cream",
      title: "Hire engineering talent",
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
      title: "Build your engineering team with confidence",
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
