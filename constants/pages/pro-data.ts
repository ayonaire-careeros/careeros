import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-data",
  template: "professional-pool",
  title: "Hire Data Specialists",
  description: "Hire Data Specialists on Cavaliers OS.",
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
          label: "Hire Data Specialists",
        },
      ],
      title: "Hire data specialists **who deliver**",
      lead: "Verified data specialists available for projects, contracts and full-time roles. Browse profiles or get a shortlist in 48 hours.",
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Data",
          variant: "green",
        },
        {
          label: "Get a Shortlist",
          href: "/find-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/data.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Available now",
          value: "Data Specialists",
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
        "Data analytics",
        "Dashboards",
        "Data engineering",
        "Data science",
        "Forecasting",
        "Data pipelines",
        "BI tools",
        "Experimentation",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i149ad4",
          title: "Data analytics",
          text: "Experienced specialists in Data analytics.",
        },
        {
          icon: "id79c73",
          title: "Dashboards",
          text: "Experienced specialists in Dashboards.",
        },
        {
          icon: "i720570",
          title: "Data engineering",
          text: "Experienced specialists in Data engineering.",
        },
        {
          icon: "ic6f087",
          title: "Data science",
          text: "Experienced specialists in Data science.",
        },
        {
          icon: "i5b37d4",
          title: "Forecasting",
          text: "Experienced specialists in Forecasting.",
        },
        {
          icon: "i2554ca",
          title: "Data pipelines",
          text: "Experienced specialists in Data pipelines.",
        },
      ],
      titleWidth: 720,
      title: "What you can hire for",
    },
    {
      type: "cta",
      title: "Find your data specialists today",
      lead: ["Browse or let us match you."],
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Data",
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
