import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-engineering",
  template: "professional-pool",
  title: "Hire Engineers",
  description: "Hire Engineers on Cavaliers OS.",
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
          label: "Hire Engineers",
        },
      ],
      title: "Hire engineers **who deliver**",
      lead: "Verified engineers available for projects, contracts and full-time roles. Browse profiles or get a shortlist in 48 hours.",
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Engineer",
          variant: "green",
        },
        {
          label: "Get a Shortlist",
          href: "/find-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/dev.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Available now",
          value: "Engineers",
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
        "Web development",
        "Mobile apps",
        "Backend & APIs",
        "Cloud & DevOps",
        "E-commerce",
        "QA & testing",
        "Security",
        "Integrations",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i9a792d",
          title: "Web development",
          text: "Experienced specialists in Web development.",
        },
        {
          icon: "i94e7e0",
          title: "Mobile apps",
          text: "Experienced specialists in Mobile apps.",
        },
        {
          icon: "ia769e1",
          title: "Backend & APIs",
          text: "Experienced specialists in Backend & APIs.",
        },
        {
          icon: "ie80c45",
          title: "Cloud & DevOps",
          text: "Experienced specialists in Cloud & DevOps.",
        },
        {
          icon: "iec8e52",
          title: "E-commerce",
          text: "Experienced specialists in E-commerce.",
        },
        {
          icon: "i57bd25",
          title: "QA & testing",
          text: "Experienced specialists in QA & testing.",
        },
      ],
      titleWidth: 720,
      title: "What you can hire for",
    },
    {
      type: "cta",
      title: "Find your engineers today",
      lead: ["Browse or let us match you."],
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Engineer",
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
