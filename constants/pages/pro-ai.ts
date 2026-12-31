import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-ai",
  template: "professional-pool",
  title: "Hire AI Developers",
  description: "Hire AI Developers on Cavaliers OS.",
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
          label: "Freelancing Platform",
          href: "/marketplace",
        },
        {
          label: "Hire AI Developers",
        },
      ],
      title: "Hire ai developers **who deliver**",
      lead: "Verified ai developers available for projects, contracts and full-time roles. Browse profiles or get a shortlist in 48 hours.",
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=AI",
          variant: "green",
        },
        {
          label: "Get a Shortlist",
          href: "/find-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/ai.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Available now",
          value: "AI Developers",
          sub: "Verified profiles",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Shortlist",
          value: "48-hour target",
          progress: 88,
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "LLM applications",
        "AI agents",
        "RAG systems",
        "Computer vision",
        "Model fine-tuning",
        "MLOps",
        "AI integrations",
        "Chatbots",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "ia1aaca",
          title: "LLM applications",
          text: "Experienced specialists in LLM applications.",
        },
        {
          icon: "ic6f087",
          title: "AI agents",
          text: "Experienced specialists in AI agents.",
        },
        {
          icon: "i7b79ad",
          title: "RAG systems",
          text: "Experienced specialists in RAG systems.",
        },
        {
          icon: "i24bf81",
          title: "Computer vision",
          text: "Experienced specialists in Computer vision.",
        },
        {
          icon: "id89e2e",
          title: "Model fine-tuning",
          text: "Experienced specialists in Model fine-tuning.",
        },
        {
          icon: "i149ad4",
          title: "MLOps",
          text: "Experienced specialists in MLOps.",
        },
      ],
      titleWidth: 720,
      title: "What you can hire for",
    },
    {
      type: "cta",
      title: "Find your ai developers today",
      lead: ["Browse or let us match you."],
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=AI",
          variant: "yellow",
        },
        {
          label: "Find Talent For Me",
          href: "/find-talent",
          variant: "ghost",
        },
      ],
    },
  ],
};
