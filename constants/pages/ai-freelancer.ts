import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-freelancer",
  template: "ai-agent",
  title: "Freelancer AI Agents",
  description: "Freelancer AI Career Support Agents.",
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
          label: "AI Career Support Agents",
          href: "/ai-agents",
        },
        {
          label: "Freelancer AI Agents",
        },
      ],
      title: "Win more freelance work with **better proposals**",
      lead: "From your Upwork profile to pitching and pricing, get AI support for every stage of your freelance career.",
      actions: [
        {
          label: "Start Free",
          href: "/get-started",
          variant: "green",
        },
        {
          label: "See Plans",
          href: "#pricing",
          variant: "outline",
        },
      ],
      chips: ["Freelancer"],
      image: "/assets/images/people/p5.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "AI agent",
          value: "Ready when you are",
          sub: "24/7",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Your progress",
          value: "Improving",
          progress: 74,
        },
      ],
    },
    {
      type: "tools",
      tone: "white",
      title: "15 AI tools in one subscription",
      lead: [
        "Pro gives you 5 uses of every tool below, every month. Or get all six categories with the Complete Suite.",
      ],
      tools: [
        {
          icon: "i2f6721",
          label: "AI Freelancer Profile Builder",
        },
        {
          icon: "i2f6721",
          label: "Freelancer Profile Review",
        },
        {
          icon: "i2f6721",
          label: "Freelance Portfolio Optimiser",
        },
        {
          icon: "i2f6721",
          label: "Client Proposal Generator",
        },
        {
          icon: "i2f6721",
          label: "Proposal Review & Optimisation",
        },
        {
          icon: "i2f6721",
          label: "Project Brief Analysis",
        },
        {
          icon: "i2f6721",
          label: "Client Requirement Analysis",
        },
        {
          icon: "i2f6721",
          label: "Freelance Pricing Assistant",
        },
        {
          icon: "i2f6721",
          label: "Rate & Quote Calculator",
        },
        {
          icon: "i2f6721",
          label: "Scope of Work Generator",
        },
        {
          icon: "i2f6721",
          label: "Client Outreach Message Writer",
        },
        {
          icon: "i2f6721",
          label: "Client Follow-Up Assistant",
        },
        {
          icon: "i2f6721",
          label: "Project Milestone Planner",
        },
        {
          icon: "i2f6721",
          label: "Freelance Contract Drafting Assistant",
        },
        {
          icon: "i2f6721",
          label: "Client Communication Assistant",
        },
      ],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Sign up",
          text: "Free account, no card needed.",
        },
        {
          num: "02",
          title: "Add your details",
          text: "Upload a CV or connect LinkedIn.",
        },
        {
          num: "03",
          title: "Work with your agents",
          text: "Generate, analyse and improve.",
        },
        {
          num: "04",
          title: "Export & apply",
          text: "Use your materials anywhere.",
        },
      ],
      titleWidth: 720,
      title: "How it works",
    },
    {
      type: "aiPlans",
      tone: "white",
      eyebrow: "FREELANCER AI AGENTS",
      title: "Spend less time preparing proposals and more time winning work",
      lead: [
        "Build stronger freelance profiles, prepare client proposals and manage the business side of independent work.",
      ],
      strip: {
        title: "Want everything?",
        text: "Get all six categories and 90 AI tools with the Complete Suite for $29 a month.",
        actions: [
          { label: "Get the Complete Suite", href: "/ai-complete", variant: "yellow" },
          { label: "Compare all plans", href: "/ai-pricing", variant: "outline" },
        ],
      },
      plans: [
        {
          name: "Free",
          price: {
            monthly: "$0",
            note: "forever",
          },
          desc: "For getting started as a freelancer.",
          features: [
            {
              text: "Freelance readiness checklist",
            },
            {
              text: "Basic freelancer profile resources",
            },
            {
              text: "Proposal writing guide",
            },
            {
              text: "One free résumé build through the universal starter offer",
            },
            {
              text: "Preview freelancer AI tools",
            },
          ],
          cta: {
            label: "Start Free",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          name: "Pro",
          price: {
            monthly: "$9",
            note: "/month",
            yearly: "$7.20",
          },
          billed: {
            monthly: "Billed monthly",
            yearly: "Billed $86.40 yearly",
          },
          desc: "For freelancers pitching and managing clients.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI Freelancer Profile Builder",
            },
            {
              text: "Freelancer Profile Review",
            },
            {
              text: "Freelance Portfolio Optimiser",
            },
            {
              text: "Client Proposal Generator",
            },
            {
              text: "Proposal Review & Optimisation",
            },
            {
              text: "Project Brief Analysis",
            },
            {
              text: "Client Requirement Analysis",
            },
            {
              text: "Freelance Pricing Assistant",
              extra: true,
            },
            {
              text: "Rate & Quote Calculator",
              extra: true,
            },
            {
              text: "Scope of Work Generator",
              extra: true,
            },
            {
              text: "Client Outreach Message Writer",
              extra: true,
            },
            {
              text: "Client Follow-Up Assistant",
              extra: true,
            },
            {
              text: "Project Milestone Planner",
              extra: true,
            },
            {
              text: "Freelance Contract Drafting Assistant",
              extra: true,
            },
            {
              text: "Client Communication Assistant",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "Freelancer AI agents",
              title: "Get Freelancer AI agents Pro",
              text: "5 uses of every tool in this category, every month.",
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
          name: "Premium / Custom",
          price: {
            monthly: "Custom",
            note: "tailored to you",
          },
          desc: "For busy freelancers and small teams.",
          features: [
            {
              text: "Higher or tailored usage limits",
            },
            {
              text: "Full Freelancer AI Agents access",
            },
            {
              text: "Advanced proposal preparation",
            },
            {
              text: "Extended client communication support",
            },
            {
              text: "Project documentation assistance",
            },
            {
              text: "Optional human proposal review",
            },
            {
              text: "Optional freelance business coaching",
            },
            {
              text: "Custom packages for independent professionals and teams",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "Freelancer AI agents" },
            href: null,
            variant: "outline",
          },
        },
      ],
      id: "pricing",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i24cfea",
          title: "Resume & job application AI",
          text: "Résumés, cover letters, ATS.",
          link: {
            label: "Explore",
            href: "/ai-resume",
          },
        },
        {
          icon: "i19e80c",
          title: "LinkedIn & branding AI",
          text: "LinkedIn and personal brand.",
          link: {
            label: "Explore",
            href: "/ai-linkedin",
          },
        },
        {
          icon: "ic6f087",
          title: "Portfolio & career development AI",
          text: "Portfolio and career growth.",
          link: {
            label: "Explore",
            href: "/ai-portfolio",
          },
        },
      ],
      titleWidth: 720,
      title: "More AI career agents",
    },
    {
      type: "cta",
      title: "Let AI handle the heavy lifting",
      lead: ["Start free. Upgrade when it’s worth it."],
      actions: [
        {
          label: "Start Free",
          href: "/get-started",
          variant: "yellow",
        },
        {
          label: "Complete Suite",
          href: "/ai-complete",
          variant: "ghost",
        },
      ],
    },
  ],
};
