import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-other",
  template: "professional-pool",
  title: "Other Specialisations",
  description: "Hire Specialists on Cavaliers OS.",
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
          label: "Other Specialisations",
        },
      ],
      title: "Hire specialists **who deliver**",
      lead: "Verified specialists available for projects, contracts and full-time roles. Browse profiles or get a shortlist in 48 hours.",
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Other",
          variant: "green",
        },
        {
          label: "Get a Shortlist",
          href: "/find-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/in1.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Available now",
          value: "Specialists",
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
        "Growth marketing",
        "Content writing",
        "Technical writing",
        "Cybersecurity",
        "Finance & accounting",
        "HR & recruitment",
        "Video & motion",
        "Customer success",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i5b37d4",
          title: "Growth marketing",
          text: "Experienced specialists in Growth marketing.",
        },
        {
          icon: "i5a4c79",
          title: "Content writing",
          text: "Experienced specialists in Content writing.",
        },
        {
          icon: "i44f264",
          title: "Technical writing",
          text: "Experienced specialists in Technical writing.",
        },
        {
          icon: "i24bf81",
          title: "Cybersecurity",
          text: "Experienced specialists in Cybersecurity.",
        },
        {
          icon: "ibb9987",
          title: "Finance & accounting",
          text: "Experienced specialists in Finance & accounting.",
        },
        {
          icon: "i893406",
          title: "HR & recruitment",
          text: "Experienced specialists in HR & recruitment.",
        },
      ],
      titleWidth: 720,
      title: "What you can hire for",
    },
    {
      type: "cta",
      title: "Find your specialists today",
      lead: ["Browse or let us match you."],
      actions: [
        {
          label: "Browse Profiles",
          href: "browse-talent.html?q=Other",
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
