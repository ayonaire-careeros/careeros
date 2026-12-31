import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-linkedin",
  template: "ai-agent",
  title: "LinkedIn & Branding AI",
  description: "LinkedIn & Professional Branding AI Agents.",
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
          label: "LinkedIn & Branding AI",
        },
      ],
      title: "A LinkedIn profile recruiters **stop scrolling for**",
      lead: "Write, analyse and optimise your LinkedIn profile and personal brand with AI that knows what recruiters search for.",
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
      chips: ["LinkedIn · Professional Branding"],
      image: "/assets/images/people/p2.jpg",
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
          label: "AI LinkedIn Profile Review",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn Headline Generator",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn About Section Writer",
        },
        {
          icon: "i2f6721",
          label: "Experience Description Optimiser",
        },
        {
          icon: "i2f6721",
          label: "Skills & Keyword Optimisation",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn SEO Assistant",
        },
        {
          icon: "i2f6721",
          label: "Personal Brand Positioning Agent",
        },
        {
          icon: "i2f6721",
          label: "Professional Bio Generator",
        },
        {
          icon: "i2f6721",
          label: "Featured Section Recommendations",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn Content Idea Generator",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn Post Writer",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn Content Calendar Planner",
        },
        {
          icon: "i2f6721",
          label: "Networking Message Writer",
        },
        {
          icon: "i2f6721",
          label: "Recruiter Outreach Message Writer",
        },
        {
          icon: "i2f6721",
          label: "LinkedIn Profile Improvement Recommendations",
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
      eyebrow: "LINKEDIN & BRANDING AI",
      title: "Make a stronger impression before the first conversation",
      lead: [
        "Improve your LinkedIn profile, communicate your expertise and build a professional presence that reflects your experience.",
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
          desc: "For getting your profile ready.",
          features: [
            {
              text: "Account registration",
            },
            {
              text: "Basic professional branding resources",
            },
            {
              text: "LinkedIn profile readiness checklist",
            },
            {
              text: "One free résumé build through the universal starter offer",
            },
            {
              text: "Preview available branding tools",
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
          desc: "For building a stronger professional presence.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI LinkedIn Profile Review",
            },
            {
              text: "LinkedIn Headline Generator",
            },
            {
              text: "LinkedIn About Section Writer",
            },
            {
              text: "Experience Description Optimiser",
            },
            {
              text: "Skills & Keyword Optimisation",
            },
            {
              text: "LinkedIn SEO Assistant",
            },
            {
              text: "Personal Brand Positioning Agent",
            },
            {
              text: "Professional Bio Generator",
              extra: true,
            },
            {
              text: "Featured Section Recommendations",
              extra: true,
            },
            {
              text: "LinkedIn Content Idea Generator",
              extra: true,
            },
            {
              text: "LinkedIn Post Writer",
              extra: true,
            },
            {
              text: "LinkedIn Content Calendar Planner",
              extra: true,
            },
            {
              text: "Networking Message Writer",
              extra: true,
            },
            {
              text: "Recruiter Outreach Message Writer",
              extra: true,
            },
            {
              text: "LinkedIn Profile Improvement Recommendations",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "LinkedIn & branding AI",
              title: "Get LinkedIn & branding AI Pro",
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
          desc: "For ongoing brand building with expert support.",
          features: [
            {
              text: "Higher or tailored usage limits",
            },
            {
              text: "Full LinkedIn & Branding AI access",
            },
            {
              text: "Advanced personal brand planning",
            },
            {
              text: "Extended content generation",
            },
            {
              text: "Ongoing profile improvement support",
            },
            {
              text: "Optional human LinkedIn profile review",
            },
            {
              text: "Optional personal branding consultation",
            },
            {
              text: "Custom usage arrangements",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "LinkedIn & branding AI" },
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
          icon: "ic6f087",
          title: "Portfolio & career development AI",
          text: "Portfolio and career growth.",
          link: {
            label: "Explore",
            href: "/ai-portfolio",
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
