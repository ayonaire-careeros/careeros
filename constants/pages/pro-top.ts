import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "pro-top",
  template: "directory",
  title: "Top Professionals",
  description: "Top-rated professionals on Cavaliers OS.",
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
          label: "Top Professionals",
        },
      ],
      title: "Our **top professionals**",
      lead: "The highest-rated, most-requested verified experts across every specialisation.",
      actions: [],
    },
    {
      type: "directory",
      tone: "white",
      id: "browse",
      spec: {
        source: "topTalent",
        search: "Search top professionals…",
        selects: [],
        pillKey: "cat",
        pills: ["All", "AI & ML", "Data", "Engineering", "Product & Design"],
        count: "top professionals",
        empty: "No matches yet. Try a different search or clear a filter.",
      },
    },
  ],
};
