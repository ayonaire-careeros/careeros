import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-product",
  template: "professional-pool",
  title: "Hire Product Talent",
  description: "Hire Product Talent on Cavaliers OS.",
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
          label: "Hire Product Talent",
        },
      ],
      title: "Hire product talent **who deliver**",
      lead: "Verified product talent available for projects, contracts and full-time roles. Browse profiles or get a shortlist in 48 hours.",
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Product",
          variant: "green",
        },
        {
          label: "Get a Shortlist",
          href: "/find-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/eng.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Available now",
          value: "Product Talent",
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
        "Product management",
        "UX design",
        "UI design",
        "User research",
        "Design systems",
        "Prototyping",
        "Product analytics",
        "Product strategy",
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
          title: "Product management",
          text: "Experienced specialists in Product management.",
        },
        {
          icon: "i471246",
          title: "UX design",
          text: "Experienced specialists in UX design.",
        },
        {
          icon: "ibb9987",
          title: "UI design",
          text: "Experienced specialists in UI design.",
        },
        {
          icon: "i99789d",
          title: "User research",
          text: "Experienced specialists in User research.",
        },
        {
          icon: "i7ad64d",
          title: "Design systems",
          text: "Experienced specialists in Design systems.",
        },
        {
          icon: "i48cd29",
          title: "Prototyping",
          text: "Experienced specialists in Prototyping.",
        },
      ],
      titleWidth: 720,
      title: "What you can hire for",
    },
    {
      type: "cta",
      title: "Find your product talent today",
      lead: ["Browse or let us match you."],
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Product",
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
