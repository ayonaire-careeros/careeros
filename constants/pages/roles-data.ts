import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles-data",
  template: "role-family",
  title: "Data Roles",
  description: "Data roles we source for.",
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
          label: "Data Roles",
        },
      ],
      title: "Data roles, **sourced by specialists**",
      lead: "We recruit across the full range of data roles, from first hires to leadership, for startups and enterprises.",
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
      image: "/assets/images/photos/data.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Open search",
          value: "Data Analyst",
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
          icon: "i149ad4",
          title: "Data analyst",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ia1aaca",
          title: "BI developer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i2554ca",
          title: "Analytics engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i720570",
          title: "Data engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ic6f087",
          title: "Data scientist",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i44f264",
          title: "Big data engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i0177c0",
          title: "Data architect",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i016f3d",
          title: "Head of data",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
      ],
      titleWidth: 720,
      title: "Data roles we fill",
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
      title: "Hiring for data?",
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
