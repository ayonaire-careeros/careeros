import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles-ai",
  template: "role-family",
  title: "AI & Research Roles",
  description: "AI & Research roles we source for.",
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
          label: "AI & Research Roles",
        },
      ],
      title: "AI & Research roles, **sourced by specialists**",
      lead: "We recruit across the full range of ai & research roles, from first hires to leadership, for startups and enterprises.",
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
      image: "/assets/images/photos/ai.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Open search",
          value: "Machine Learning Engineer",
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
          icon: "ic6f087",
          title: "Machine learning engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "idfd41e",
          title: "LLM / GenAI engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i99789d",
          title: "AI research scientist",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ia1aaca",
          title: "Applied scientist",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i471246",
          title: "Computer vision engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i506ad5",
          title: "NLP engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "ie80c45",
          title: "MLOps engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i7595b6",
          title: "AI product manager",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "idfb441",
          title: "Prompt & evaluation engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
        {
          icon: "i127047",
          title: "Forward deployed AI engineer",
          tint: true,
          text: "Junior to principal level, full-time or contract.",
          link: {
            label: "Hire now",
            href: "/talent-search",
          },
        },
      ],
      titleWidth: 720,
      title: "AI & Research roles we fill",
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
      title: "Hiring for ai & research?",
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
