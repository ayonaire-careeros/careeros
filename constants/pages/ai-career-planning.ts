import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-career-planning",
  template: "ai-agent",
  title: "Career Readiness & Planning AI",
  description: "Career Readiness & Career Planning AI.",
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
          label: "Career Readiness & Planning AI",
        },
      ],
      title: "Plan your next career move with **a clear path**",
      lead: "Build your career profile, see your readiness at a glance, close skill gaps and follow a personal roadmap.",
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
      chips: ["Career Readiness · Career Planning"],
      image: "/assets/images/photos/in1.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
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
          label: "AI Career Readiness Assessment",
        },
        {
          icon: "i2f6721",
          label: "Career Path Recommendation Agent",
        },
        {
          icon: "i2f6721",
          label: "Career Skills Gap Analysis",
        },
        {
          icon: "i2f6721",
          label: "Career Transition Planner",
        },
        {
          icon: "i2f6721",
          label: "Personalised Career Roadmap",
        },
        {
          icon: "i2f6721",
          label: "Professional Strengths Assessment",
        },
        {
          icon: "i2f6721",
          label: "Job Role Suitability Analysis",
        },
        {
          icon: "i2f6721",
          label: "Career Goal Planner",
        },
        {
          icon: "i2f6721",
          label: "Skills Development Roadmap",
        },
        {
          icon: "i2f6721",
          label: "Learning Recommendation Agent",
        },
        {
          icon: "i2f6721",
          label: "Career Progress Review",
        },
        {
          icon: "i2f6721",
          label: "Career Milestone Planner",
        },
        {
          icon: "i2f6721",
          label: "Job Market Readiness Assessment",
        },
        {
          icon: "i2f6721",
          label: "Professional Development Planner",
        },
        {
          icon: "i2f6721",
          label: "Career Accountability Planner",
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
      eyebrow: "CAREER READINESS & PLANNING AI",
      title: "Make better career decisions with a clearer plan",
      lead: [
        "Understand your strengths, identify what you need to improve and plan your next career move.",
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
          desc: "For a first look at your readiness.",
          features: [
            {
              text: "Basic career readiness checklist",
            },
            {
              text: "Career planning resources",
            },
            {
              text: "Personal account setup",
            },
            {
              text: "One free résumé build through the universal starter offer",
            },
            {
              text: "Preview career planning tools",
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
          desc: "For building and following a personal roadmap.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI Career Readiness Assessment",
            },
            {
              text: "Career Path Recommendation Agent",
            },
            {
              text: "Career Skills Gap Analysis",
            },
            {
              text: "Career Transition Planner",
            },
            {
              text: "Personalised Career Roadmap",
            },
            {
              text: "Professional Strengths Assessment",
            },
            {
              text: "Job Role Suitability Analysis",
            },
            {
              text: "Career Goal Planner",
              extra: true,
            },
            {
              text: "Skills Development Roadmap",
              extra: true,
            },
            {
              text: "Learning Recommendation Agent",
              extra: true,
            },
            {
              text: "Career Progress Review",
              extra: true,
            },
            {
              text: "Career Milestone Planner",
              extra: true,
            },
            {
              text: "Job Market Readiness Assessment",
              extra: true,
            },
            {
              text: "Professional Development Planner",
              extra: true,
            },
            {
              text: "Career Accountability Planner",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "Career readiness & planning AI",
              title: "Get Career readiness & planning AI Pro",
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
          desc: "For a personalised strategy with expert support.",
          features: [
            {
              text: "Higher or tailored usage limits",
            },
            {
              text: "Full Career Readiness & Planning AI access",
            },
            {
              text: "Advanced career assessment",
            },
            {
              text: "Extended career planning support",
            },
            {
              text: "Personalised career strategy",
            },
            {
              text: "Optional human career consultation",
            },
            {
              text: "Optional dedicated career manager",
            },
            {
              text: "Custom development and accountability arrangements",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "Career readiness & planning AI" },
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
