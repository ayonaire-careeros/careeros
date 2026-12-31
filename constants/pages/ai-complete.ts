import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-complete",
  template: "ai-agent",
  title: "Complete AI Career Suite",
  description: "Complete AI Career Support Agents subscription.",
  blocks: [
    {
      type: "hero",
      variant: "center",
      dark: true,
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
          label: "Complete AI Career Suite",
        },
      ],
      title: "Every AI career tool in **one subscription**",
      lead: "Get all six AI categories (90 tools) for résumés, LinkedIn, portfolios, interviews, freelancing and career planning.",
      actions: [
        {
          label: "Subscribe Now",
          href: "#pricing",
          variant: "yellow",
        },
        {
          label: "Start Free",
          href: "/get-started",
          variant: "ghost",
        },
      ],
      chips: ["90 AI tools", "6 categories", "Best value"],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i07e3e0",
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
          icon: "iea9c0c",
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
        {
          icon: "idfd41e",
          title: "Freelancer AI agents",
          text: "Profiles, proposals and pricing.",
          link: {
            label: "Explore",
            href: "/ai-freelancer",
          },
        },
        {
          icon: "i3a58c9",
          title: "Career readiness & planning AI",
          text: "Readiness and roadmaps.",
          link: {
            label: "Explore",
            href: "/ai-career-planning",
          },
        },
      ],
      titleWidth: 720,
      title: "Everything included",
    },
    {
      type: "stats",
      tone: "green",
      titleWidth: 720,
      title: "The complete suite at a glance",
      items: [
        {
          value: "63",
          label: "AI tools",
          text: "Across six categories",
        },
        {
          value: "6",
          label: "Categories",
          text: "Résumé to roadmap",
        },
        {
          value: "24/7",
          label: "Availability",
          text: "Work at your pace",
        },
        {
          value: "20%",
          label: "Saved yearly",
          text: "Versus monthly billing",
        },
      ],
    },
    {
      type: "aiPlans",
      tone: "white",
      eyebrow: "COMPLETE AI CAREER SUITE",
      title: "One plan, everything included",
      lead: [
        "Get all six AI categories and 90 career tools in one subscription, instead of paying for each one separately.",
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
      id: "pricing",
    },
    {
      type: "aiTabs",
      footer: {
        note: "Pro and Complete Suite: 5 uses of each listed tool per monthly billing cycle. Premium / Custom usage is agreed separately.",
      },
      tone: "cream",
      title: "Every tool included",
      lead: ["Five uses of each tool, every month, across all six categories."],
      tabs: [
        {
          id: "resume",
          label: "Résumé & job application AI",
          title: "Résumé & job application AI",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Résumé Builder",
            },
            {
              icon: "i2f6721",
              label: "AI Résumé Review",
            },
            {
              icon: "i2f6721",
              label: "ATS Résumé Checker",
            },
            {
              icon: "i2f6721",
              label: "Résumé Keyword Optimisation",
            },
            {
              icon: "i2f6721",
              label: "Job Description Matching",
            },
            {
              icon: "i2f6721",
              label: "Job-Specific Résumé Tailoring",
            },
            {
              icon: "i2f6721",
              label: "AI Cover Letter Generator",
            },
            {
              icon: "i2f6721",
              label: "Cover Letter Optimisation",
            },
            {
              icon: "i2f6721",
              label: "Achievement & Experience Rewriter",
            },
            {
              icon: "i2f6721",
              label: "Professional Summary Generator",
            },
            {
              icon: "i2f6721",
              label: "Skills Section Optimiser",
            },
            {
              icon: "i2f6721",
              label: "Job Application Email Writer",
            },
            {
              icon: "i2f6721",
              label: "Application Question Assistant",
            },
            {
              icon: "i2f6721",
              label: "Recruiter Follow-Up Writer",
            },
            {
              icon: "i2f6721",
              label: "Résumé Quality Feedback",
            },
          ],
        },
        {
          id: "linkedin",
          label: "LinkedIn & branding AI",
          title: "LinkedIn & branding AI",
          count: "15 tools",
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
          id: "portfolio",
          label: "Portfolio & career development AI",
          title: "Portfolio & career development AI",
          count: "15 tools",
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
          id: "interview",
          label: "AI interview support",
          title: "AI interview support",
          count: "15 tools",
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
          id: "freelancer",
          label: "Freelancer AI agents",
          title: "Freelancer AI agents",
          count: "15 tools",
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
          id: "planning",
          label: "Career readiness & planning AI",
          title: "Career readiness & planning AI",
          count: "15 tools",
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
      ],
    },
    {
      type: "table",
      compact: true,
      title: "Pay monthly, or save 20% yearly",
      lead: [
        "Yearly plans keep the same monthly allowances. Your uses reset each month rather than arriving all at once.",
      ],
      tone: "white",
      head: ["Plan", "Monthly", "Yearly (20% off)", "Yearly, per month"],
      rows: [
        ["Free", "$0", "$0", "—"],
        ["Single category Pro", "$9", "$86.40", "$7.20"],
        ["Complete AI Career Suite", "$29", "$278.40", "$23.20"],
        ["Premium / Custom", "Custom", "Custom", "—"],
      ],
    },
    {
      type: "cta",
      title: "Your career, fully equipped",
      lead: ["Start free, or get every AI career tool for $29 a month."],
      actions: [
        {
          label: "Subscribe Now",
          href: "#pricing",
          variant: "yellow",
        },
        {
          label: "Talk to Us",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
