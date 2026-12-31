import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles-product",
  template: "role-family",
  title: "Product & Design Roles",
  description: "Product & Design roles we source for.",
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
          label: "Roles We Source For",
          href: "/roles",
        },
        {
          label: "Product & Design Roles",
        },
      ],
      title: "Product & Design roles, **sourced by specialists**",
      lead: "We recruit across the full range of product & design roles, from first hires to leadership, for startups and enterprises.",
      actions: [
        {
          label: "Hire for This Role",
          href: "/talent-search",
          variant: "green",
        },
        {
          label: "All Roles",
          href: "/roles",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/eng.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Open search",
          value: "Product Manager",
          sub: "Shortlist in progress",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Candidates screened",
          value: "This week",
          progress: 72,
        },
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i7595b6",
          title: "Product manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ia1aaca",
          title: "Senior / group PM",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "icfb6f0",
          title: "Product designer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i99789d",
          title: "UX researcher",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i24cfea",
          title: "UI designer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i149ad4",
          title: "Product analyst",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i893406",
          title: "Product marketing manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i016f3d",
          title: "Head of product",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
      ],
      titleWidth: 720,
      title: "Product & Design roles we fill",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Role brief",
          text: "Skills, level, budget and team context.",
        },
        {
          num: "02",
          title: "Specialist sourcing",
          text: "Search our network and beyond.",
        },
        {
          num: "03",
          title: "Practical screening",
          text: "Assessments designed with practitioners.",
        },
        {
          num: "04",
          title: "Shortlist & hire",
          text: "Interview-ready candidates, with offer support.",
        },
      ],
      titleWidth: 720,
      title: "How we hire for these roles",
    },
    {
      type: "cta",
      title: "Hiring for product & design?",
      lead: ["Tell us about the role."],
      actions: [
        {
          label: "Start a Search",
          href: "/talent-search",
          variant: "yellow",
        },
        {
          label: "Browse Profiles",
          href: "/browse-talent",
          variant: "ghost",
        },
      ],
    },
  ],
};
