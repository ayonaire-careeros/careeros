import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles-engineering",
  template: "role-family",
  title: "Engineering Roles",
  description: "Engineering roles we source for.",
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
          label: "Engineering Roles",
        },
      ],
      title: "Engineering roles, **sourced by specialists**",
      lead: "We recruit across the full range of engineering roles, from first hires to leadership, for startups and enterprises.",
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
      image: "/assets/images/photos/dev.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Open search",
          value: "Backend Engineer",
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
          icon: "ia769e1",
          title: "Backend engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i2554ca",
          title: "Frontend engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i7ad64d",
          title: "Full-stack engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i94e7e0",
          title: "Mobile engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ie80c45",
          title: "DevOps engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i7f7c37",
          title: "Cloud engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "id79c73",
          title: "Site reliability engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i24bf81",
          title: "Security engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i57bd25",
          title: "QA / test engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i893406",
          title: "Engineering manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
      ],
      titleWidth: 720,
      title: "Engineering roles we fill",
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
      title: "Hiring for engineering?",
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
