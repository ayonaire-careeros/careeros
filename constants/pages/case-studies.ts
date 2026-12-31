import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "case-studies",
  template: "company",
  title: "Case Studies",
  description: "How teams and professionals use Cavaliers OS.",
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
          label: "Case Studies",
        },
      ],
      title: "What good looks like with **Cavaliers OS**",
      lead: "Example scenarios showing how employers and professionals use the platform, from a first hire to a multi-country team.",
      actions: [],
      strip: [
        "/assets/images/photos/case.jpg",
        "/assets/images/photos/eng.jpg",
        "/assets/images/people/p5.jpg",
      ],
    },
    {
      type: "stories",
      tone: "white",
      stories: [
        {
          chip: "Specialist AI recruitment · Employer of Record",
          title: "Fintech startup builds an AI team in 6 weeks",
          text: "A 40-person payments company needed three ML engineers fast. Specialist recruiters delivered a shortlist in 10 days; two hires were in Kenya, onboarded through EOR without a local entity.",
          image: "/assets/images/photos/case.jpg",
          stats: [
            {
              value: "6 wks",
              label: "brief to start date",
            },
            {
              value: "3",
              label: "ML engineers hired",
            },
            {
              value: "0",
              label: "entities set up",
            },
          ],
        },
        {
          chip: "Training · Industry-Ready Projects · AI Career Agents",
          title: "Graduate lands first data role",
          text: "A recent graduate completed the job readiness track, shipped two production-style data projects and used AI tailoring for every application.",
          image: "/assets/images/people/p3.jpg",
          stats: [
            {
              value: "2",
              label: "portfolio projects",
            },
            {
              value: "11",
              label: "tailored applications",
            },
            {
              value: "1",
              label: "offer accepted",
            },
          ],
        },
        {
          chip: "Workforce Management",
          title: "Logistics company replaces five HR tools",
          text: "A 300-person logistics business moved records, leave, payroll and performance onto one platform, with approvals automated end to end.",
          image: "/assets/images/photos/process.jpg",
          stats: [
            {
              value: "5 → 1",
              label: "tools consolidated",
            },
            {
              value: "70%",
              label: "less manual admin",
            },
            {
              value: "2 days",
              label: "faster payroll close",
            },
          ],
        },
        {
          chip: "Marketplace · Embedded teams",
          title: "Agency scales delivery without hiring sprees",
          text: "A design agency used verified freelancers and an embedded dev squad to take on two enterprise clients without adding permanent headcount.",
          image: "/assets/images/photos/dev.jpg",
          stats: [
            {
              value: "2",
              label: "new enterprise clients",
            },
            {
              value: "8",
              label: "experts engaged",
            },
            {
              value: "3 wks",
              label: "to full capacity",
            },
          ],
        },
      ],
    },
    {
      type: "note",
      text: "These are illustrative scenarios that show how the products work together. Real client stories will be published here with permission.",
    },
    {
      type: "cta",
      title: "Write your own success story",
      lead: ["Tell us what you’re working on."],
      actions: [
        {
          label: "Start Hiring",
          href: "/talent-search",
          variant: "yellow",
        },
        {
          label: "Find Opportunities",
          href: "/jobs",
          variant: "ghost",
        },
      ],
    },
  ],
};
