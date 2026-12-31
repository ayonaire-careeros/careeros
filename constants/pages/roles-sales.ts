import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles-sales",
  template: "role-family",
  title: "Sales & Growth Roles",
  description: "Sales & Growth roles we source for.",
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
          label: "Sales & Growth Roles",
        },
      ],
      title: "Sales & Growth roles, **sourced by specialists**",
      lead: "We recruit across the full range of sales & growth roles, from first hires to leadership, for startups and enterprises.",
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
      image: "/assets/images/people/p5.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Open search",
          value: "Sales Development Rep",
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
          icon: "id89e2e",
          title: "Sales development rep",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ie41bf0",
          title: "Account executive",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "idfd41e",
          title: "Account manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i48cd29",
          title: "Partnerships manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "icd4dbc",
          title: "Growth marketer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i149ad4",
          title: "Performance marketer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i471246",
          title: "Content marketer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ic6f087",
          title: "Customer success manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i7ad64d",
          title: "Head of sales",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
      ],
      titleWidth: 720,
      title: "Sales & Growth roles we fill",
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
      title: "Hiring for sales & growth?",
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
