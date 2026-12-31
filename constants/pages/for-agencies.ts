import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "for-agencies",
  template: "employer-solution",
  title: "For Agencies",
  description:
    "Scale delivery with vetted specialists who can work under your brand, so you can say yes to more clients.",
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
          label: "For Agencies",
        },
      ],
      title: "Take on more clients without **hiring more staff**",
      lead: "Scale delivery with vetted specialists who can work under your brand, so you can say yes to more clients.",
      actions: [
        {
          label: "Become a Partner",
          href: "/contact",
          variant: "green",
        },
        {
          label: "Browse Talent",
          href: "/browse-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/in2.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Matched",
          value: "Shortlist ready",
          sub: "48-hour target",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Satisfaction focus",
          value: "Quality first",
          progress: 95,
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
          icon: "ib0acdb",
          title: "White-label talent",
          text: "Experts who work as part of your team.",
        },
        {
          icon: "i91feca",
          title: "On-demand specialists",
          text: "AI, data, dev and design when projects need them.",
        },
        {
          icon: "ide41bc",
          title: "Agency partner program",
          text: "Preferred rates and dedicated support.",
        },
        {
          icon: "i016f3d",
          title: "Quality you can stand behind",
          text: "Verified skills and references.",
        },
        {
          icon: "i7ad64d",
          title: "Flexible bench",
          text: "No idle salaries between projects.",
        },
        {
          icon: "i44f264",
          title: "Partner listing",
          text: "Agencies can also list services and win work.",
        },
      ],
      titleWidth: 720,
      title: "Why teams choose Cavaliers OS",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Create your account",
          text: "Free and quick.",
        },
        {
          num: "02",
          title: "Share what you need",
          text: "Project, role or team.",
        },
        {
          num: "03",
          title: "Meet verified talent",
          text: "Interview and choose.",
        },
        {
          num: "04",
          title: "Work with confidence",
          text: "Contracts, milestones and secure payments.",
        },
      ],
      titleWidth: 720,
      title: "Getting started",
    },
    {
      type: "cta",
      title: "Ready when you are",
      lead: ["Browse talent or post your first project."],
      actions: [
        {
          label: "Browse Talent",
          href: "/browse-talent",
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
