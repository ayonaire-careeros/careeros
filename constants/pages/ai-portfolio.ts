import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-portfolio",
  template: "ai-agent",
  title: "Portfolio & Career Development AI",
  description: "Portfolio & Career Development AI Agents.",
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
          label: "Portfolio & Career Development AI",
        },
      ],
      title: "Turn your work into **proof employers trust**",
      lead: "Build and review your portfolio, write project case studies, find skill gaps and plan your next career steps with AI.",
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
      chips: ["Portfolio · Career Development"],
      image: "/assets/images/photos/in2.jpg",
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
          label: "AI Portfolio Builder",
        },
        {
          icon: "i2f6721",
          label: "Portfolio Structure Planner",
        },
        {
          icon: "i2f6721",
          label: "AI Portfolio Review",
        },
        {
          icon: "i2f6721",
          label: "Project Description Generator",
        },
        {
          icon: "i2f6721",
          label: "Case Study Writer",
        },
        {
          icon: "i2f6721",
          label: "Project Documentation Assistant",
        },
        {
          icon: "i2f6721",
          label: "GitHub Profile Review",
        },
        {
          icon: "i2f6721",
          label: "GitHub README Generator",
        },
        {
          icon: "i2f6721",
          label: "Technical Portfolio Optimiser",
        },
        {
          icon: "i2f6721",
          label: "Project Achievement Writer",
        },
        {
          icon: "i2f6721",
          label: "Proof-of-Work Presentation Assistant",
        },
        {
          icon: "i2f6721",
          label: "Portfolio Gap Analysis",
        },
        {
          icon: "i2f6721",
          label: "Career Development Roadmap",
        },
        {
          icon: "i2f6721",
          label: "Skills Development Planner",
        },
        {
          icon: "i2f6721",
          label: "Portfolio Improvement Recommendations",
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
      eyebrow: "PORTFOLIO & CAREER DEVELOPMENT AI",
      title: "Give employers more than a list of skills",
      lead: [
        "Present your experience, projects and achievements with a portfolio that demonstrates what you can do.",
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
          desc: "For planning your first portfolio.",
          features: [
            {
              text: "Portfolio readiness checklist",
            },
            {
              text: "Basic portfolio planning resources",
            },
            {
              text: "Access to account setup",
            },
            {
              text: "One free résumé build through the universal starter offer",
            },
            {
              text: "Preview portfolio AI tools",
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
          desc: "For showing real proof of your work.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI Portfolio Builder",
            },
            {
              text: "Portfolio Structure Planner",
            },
            {
              text: "AI Portfolio Review",
            },
            {
              text: "Project Description Generator",
            },
            {
              text: "Case Study Writer",
            },
            {
              text: "Project Documentation Assistant",
            },
            {
              text: "GitHub Profile Review",
            },
            {
              text: "GitHub README Generator",
              extra: true,
            },
            {
              text: "Technical Portfolio Optimiser",
              extra: true,
            },
            {
              text: "Project Achievement Writer",
              extra: true,
            },
            {
              text: "Proof-of-Work Presentation Assistant",
              extra: true,
            },
            {
              text: "Portfolio Gap Analysis",
              extra: true,
            },
            {
              text: "Career Development Roadmap",
              extra: true,
            },
            {
              text: "Skills Development Planner",
              extra: true,
            },
            {
              text: "Portfolio Improvement Recommendations",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "Portfolio & career development AI",
              title: "Get Portfolio & career development AI Pro",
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
          desc: "For in-depth portfolio and project support.",
          features: [
            {
              text: "Higher or tailored usage limits",
            },
            {
              text: "Full Portfolio & Career Development AI access",
            },
            {
              text: "Advanced portfolio development support",
            },
            {
              text: "Multiple portfolio and project reviews",
            },
            {
              text: "Extended case study creation",
            },
            {
              text: "Optional human portfolio review",
            },
            {
              text: "Optional technical portfolio mentorship",
            },
            {
              text: "Personalised development support",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "Portfolio & career development AI" },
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
          icon: "i953445",
          title: "AI interview support",
          text: "Voice and text interview practice.",
          link: {
            label: "Explore",
            href: "/ai-interview",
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
