import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "for-startups",
  template: "employer-solution",
  title: "For Startups",
  description:
    "Senior talent when you need it, without long hiring cycles or heavy overhead. Perfect for MVPs, launches and scaling sprints.",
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
          label: "For Startups",
        },
      ],
      title: "Hire your first team **without a big HR budget**",
      lead: "Senior talent when you need it, without long hiring cycles or heavy overhead. Perfect for MVPs, launches and scaling sprints.",
      actions: [
        {
          label: "Find Talent",
          href: "/find-talent",
          variant: "green",
        },
        {
          label: "Embedded Teams",
          href: "/embedded-teams",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/eng.jpg",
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
          icon: "i44f264",
          title: "MVP squads",
          text: "Ship your first version with a ready-made team.",
        },
        {
          icon: "i7595b6",
          title: "Fractional leaders",
          text: "Part-time CTOs, heads of product and growth leads.",
        },
        {
          icon: "ia1aaca",
          title: "Startup-friendly pricing",
          text: "Discounts for early-stage companies.",
        },
        {
          icon: "ibb9987",
          title: "Pay as you go",
          text: "No long contracts.",
        },
        {
          icon: "i66f7a7",
          title: "From freelance to full time",
          text: "Convert great contractors into hires.",
        },
        {
          icon: "icd4dbc",
          title: "Founder support",
          text: "Hiring advice from people who’ve scaled teams.",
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
