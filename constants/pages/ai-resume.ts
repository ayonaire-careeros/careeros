import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-resume",
  template: "ai-agent",
  title: "Resume & Job Application AI",
  description: "Resume & Job Application AI Agents.",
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
          label: "Resume & Job Application AI",
        },
      ],
      title: "Your skills deserve a **better first impression**",
      lead: "Build, improve and tailor résumés and cover letters for every role, checked against applicant tracking systems before you hit apply.",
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
      chips: ["Resume · Job Application"],
      image: "/assets/images/photos/form.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 86,
          rows: [
            {
              title: "Added 6 missing keywords",
              sub: "",
              score: "",
            },
            {
              title: "Quantified 3 achievements",
              sub: "",
              score: "",
            },
            {
              title: "Fixed ATS-unfriendly layout",
              sub: "",
              score: "",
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
      eyebrow: "RÉSUMÉ & JOB APPLICATION AI",
      title: "Better applications start with a better résumé",
      lead: [
        "Create professional résumés, improve job applications and prepare documents tailored to the roles you want.",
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
          desc: "For trying the résumé builder.",
          features: [
            {
              text: "1 free résumé creation",
            },
            {
              text: "Professional résumé templates",
            },
            {
              text: "Basic résumé editing",
            },
            {
              text: "PDF résumé download",
            },
            {
              text: "Save your résumé",
            },
            {
              text: "Preview other available AI tools",
            },
          ],
          cta: {
            label: "Build My Free Résumé",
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
          desc: "For professionals actively applying for jobs.",
          uses: "5 uses per feature, every month:",
          features: [
            {
              text: "AI Résumé Builder",
            },
            {
              text: "AI Résumé Review",
            },
            {
              text: "ATS Résumé Checker",
            },
            {
              text: "Résumé Keyword Optimisation",
            },
            {
              text: "Job Description Matching",
            },
            {
              text: "Job-Specific Résumé Tailoring",
            },
            {
              text: "AI Cover Letter Generator",
            },
            {
              text: "Cover Letter Optimisation",
              extra: true,
            },
            {
              text: "Achievement & Experience Rewriter",
              extra: true,
            },
            {
              text: "Professional Summary Generator",
              extra: true,
            },
            {
              text: "Skills Section Optimiser",
              extra: true,
            },
            {
              text: "Job Application Email Writer",
              extra: true,
            },
            {
              text: "Application Question Assistant",
              extra: true,
            },
            {
              text: "Recruiter Follow-Up Writer",
              extra: true,
            },
            {
              text: "Résumé Quality Feedback",
              extra: true,
            },
          ],
          showAll: "Show all 15 tools",
          footnote: "Also includes saved documents, available templates and PDF exports.",
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "Résumé & job application AI",
              title: "Get Résumé & job application AI Pro",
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
          desc: "For professionals who need more extensive application support.",
          features: [
            {
              text: "Higher or tailored usage limits",
            },
            {
              text: "Access to every Résumé & Job Application AI feature",
            },
            {
              text: "Multiple résumé versions",
            },
            {
              text: "Advanced application support",
            },
            {
              text: "Extended document storage",
            },
            {
              text: "Optional human résumé review",
            },
            {
              text: "Optional personalised career support",
            },
            {
              text: "Custom usage arrangements",
            },
          ],
          cta: {
            label: "Build My Plan",
            request: { kind: "custom", name: "Résumé & job application AI" },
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
