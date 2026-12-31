import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "browse-talent",
  template: "directory",
  title: "Browse Marketplace",
  description: "Browse verified professionals and freelancers.",
  blocks: [
    {
      type: "hero",
      variant: "center",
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
          label: "Browse Marketplace",
        },
      ],
      title: "Browse **verified** talent",
      lead: "Search by skill, specialisation and availability. Request an introduction to anyone who fits.",
      actions: [],
      chips: ["Verified profiles", "Transparent rates", "Fast introductions"],
    },
    {
      type: "directory",
      tone: "white",
      id: "browse",
      spec: {
        source: "talent",
        search: "Search by skill, role or name…",
        selects: [
          {
            key: "level",
            options: [
              {
                value: "",
                label: "Any seniority",
              },
              {
                value: "Mid",
                label: "Mid",
              },
              {
                value: "Senior",
                label: "Senior",
              },
            ],
          },
          {
            key: "type",
            options: [
              {
                value: "",
                label: "Any engagement",
              },
              {
                value: "Freelance",
                label: "Freelance",
              },
              {
                value: "Contract",
                label: "Contract",
              },
              {
                value: "Full time",
                label: "Full time",
              },
            ],
          },
        ],
        pillKey: "cat",
        pills: [
          "All",
          "AI & ML",
          "Data",
          "Engineering",
          "Product & Design",
          "Sales & Growth",
          "Other",
        ],
        count: "professionals",
        empty: "No matches yet. Try a different search or clear a filter.",
      },
    },
    {
      type: "cta",
      title: "Would you rather we found them for you?",
      lead: ["Share your brief and get a curated shortlist in 48 hours."],
      actions: [
        {
          label: "Find Talent For Me",
          href: "/find-talent",
          variant: "yellow",
        },
        {
          label: "Post a Project",
          href: "/post-job",
          variant: "ghost",
        },
      ],
    },
  ],
};
