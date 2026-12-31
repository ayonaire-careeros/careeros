import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-interview",
  template: "ai-agent",
  title: "AI Interview Support",
  description: "AI Interview Support Agents.",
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
          label: "AI Interview Support",
        },
      ],
      title: "Walk into every interview **already prepared**",
      lead: "Practise with an AI interviewer by voice or text, in technical, behavioural, HR or hiring-manager mode, and get answer-by-answer feedback.",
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
      chips: ["AI Interview Support Agents"],
      image: "/assets/images/people/p2.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          rows: [
            {
              title: "Structure (STAR)",
              sub: "",
              score: "8.5/10",
            },
            {
              title: "Clarity & pace",
              sub: "",
              score: "7.9/10",
            },
            {
              title: "Role relevance",
              sub: "",
              score: "9.1/10",
            },
          ],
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
          label: "AI Text Mock Interview",
        },
        {
          icon: "i2f6721",
          label: "AI Voice Mock Interview",
        },
        {
          icon: "i2f6721",
          label: "Behavioural Interview Practice",
        },
        {
          icon: "i2f6721",
          label: "Technical Interview Practice",
        },
        {
          icon: "i2f6721",
          label: "Role-Specific Interview Simulation",
        },
        {
          icon: "i2f6721",
          label: "HR Screening Interview Practice",
        },
        {
          icon: "i2f6721",
          label: "Competency-Based Interview Practice",
        },
        {
          icon: "i2f6721",
          label: "STAR Answer Builder",
        },
        {
          icon: "i2f6721",
          label: "Interview Answer Review",
        },
        {
          icon: "i2f6721",
          label: "Communication Feedback",
        },
        {
          icon: "i2f6721",
          label: "Interview Performance Assessment",
        },
        {
          icon: "i2f6721",
          label: "Interview Question Generator",
        },
        {
          icon: "i2f6721",
          label: "Interview Preparation Planner",
        },
        {
          icon: "i2f6721",
          label: "Salary Negotiation Practice",
        },
        {
          icon: "i2f6721",
          label: "Interview Follow-Up Email Writer",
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
      eyebrow: "AI INTERVIEW SUPPORT",
      title: "Prepare for interviews with more confidence",
      lead: [
        "Practise realistic interview questions, receive feedback and improve how you present your experience.",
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
          desc: "For starting your preparation.",
          features: [
            {
              text: "Interview preparation checklist",
            },
            {
              text: "Sample interview questions",
            },
            {
              text: "Basic interview readiness resources",
            },
            {
              text: "One free résumé build through the universal starter offer",
            },
            {
              text: "Preview interview practice tools",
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
          desc: "For regular, realistic interview practice.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI Text Mock Interview",
            },
            {
              text: "AI Voice Mock Interview",
            },
            {
              text: "Behavioural Interview Practice",
            },
            {
              text: "Technical Interview Practice",
            },
            {
              text: "Role-Specific Interview Simulation",
            },
            {
              text: "HR Screening Interview Practice",
            },
            {
              text: "Competency-Based Interview Practice",
            },
            {
              text: "STAR Answer Builder",
              extra: true,
            },
            {
              text: "Interview Answer Review",
              extra: true,
            },
            {
              text: "Communication Feedback",
              extra: true,
            },
            {
              text: "Interview Performance Assessment",
              extra: true,
            },
            {
              text: "Interview Question Generator",
              extra: true,
            },
            {
              text: "Interview Preparation Planner",
              extra: true,
            },
            {
              text: "Salary Negotiation Practice",
              extra: true,
            },
            {
              text: "Interview Follow-Up Email Writer",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "AI interview support",
              title: "Get AI interview support Pro",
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
          desc: "For high-stakes interviews and extended practice.",
          features: [
            {
              text: "Higher interview practice limits",
            },
            {
              text: "Full AI Interview Support access",
            },
            {
              text: "Extended voice interview sessions",
            },
            {
              text: "Advanced role-specific simulations",
            },
            {
              text: "Detailed interview performance reports",
            },
            {
              text: "Optional human mock interviews",
            },
            {
              text: "Optional specialist interview coaching",
            },
            {
              text: "Custom preparation packages",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "AI interview support" },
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
