import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "interview-services",
  template: "career-service",
  title: "Interview Services",
  description: "Interview Services: human-led career services.",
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
          label: "Career Coaching",
          href: "/career-coaching",
        },
        {
          label: "Interview Services",
        },
      ],
      title: "Practise with people who **actually interview**",
      lead: "Realistic mock interviews with technical experts, HR professionals and hiring managers, plus detailed feedback and an improvement plan.",
      actions: [
        {
          label: "Book a Service",
          href: "#pricing",
          variant: "green",
        },
        {
          label: "Talk to an Advisor",
          href: "/contact",
          variant: "outline",
        },
      ],
      image: "/assets/images/people/p2.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          rows: [
            {
              title: "Structure (STAR)",
              sub: "",
              score: "8.5/10",
            },
            {
              title: "Clarity & pace",
              sub: "",
              score: "7.9/10",
            },
            {
              title: "Role relevance",
              sub: "",
              score: "9.1/10",
            },
          ],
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
          icon: "i9a792d",
          title: "Human technical mock interview",
          text: "Coding, system design or domain-specific.",
        },
        {
          icon: "ie41bf0",
          title: "Human HR mock interview",
          text: "Motivation, culture fit and expectations.",
        },
        {
          icon: "i893406",
          title: "Behavioural mock interview",
          text: "STAR stories that land.",
        },
        {
          icon: "ia1aaca",
          title: "Hiring-manager mock interview",
          text: "The conversation that decides the offer.",
        },
        {
          icon: "i2e693a",
          title: "Role-specific preparation",
          text: "Tailored to your target role and company.",
        },
        {
          icon: "i953445",
          title: "Interview feedback",
          text: "Scored, specific and honest.",
        },
        {
          icon: "i3a58c9",
          title: "Interview improvement plan",
          text: "What to practise next.",
        },
      ],
      titleWidth: 720,
      title: "Services in this category",
      lead: ["Book one service or bundle them for better value."],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Book",
          text: "Choose a service and time.",
        },
        {
          num: "02",
          title: "Share",
          text: "Upload materials and goals.",
        },
        {
          num: "03",
          title: "Session or review",
          text: "Work with an expert.",
        },
        {
          num: "04",
          title: "Act on feedback",
          text: "Get a clear action plan.",
        },
      ],
      titleWidth: 720,
      title: "How it works",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Single mock",
          plan: true,
          text: "One mock interview of your choice.",
          list: ["60-minute session", "Recorded feedback", "Scorecard"],
          price: {
            amount: "$69",
            note: "one-off",
            yearly: "$69",
          },
          action: {
            label: "Book Mock",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Interview sprint",
          plan: true,
          text: "Three mocks over two weeks.",
          list: ["Technical, behavioural and HM", "Improvement plan", "Final readiness check"],
          price: {
            amount: "$179",
            note: "one-off",
            yearly: "$179",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Book Sprint",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Role-specific",
          plan: true,
          text: "For a specific upcoming interview.",
          list: ["Company & role research", "Tailored mock", "Question bank"],
          price: {
            amount: "$119",
            note: "one-off",
            yearly: "$119",
          },
          action: {
            label: "Book Now",
            href: "/contact",
            variant: "outline",
          },
        },
      ],
      titleWidth: 860,
      title: "Choose how you’d like to work with us",
      align: "center",
      id: "pricing",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i471246",
          title: "Career review services",
          text: "Expert reviews of your CV, LinkedIn and portfolio.",
          link: {
            label: "Explore",
            href: "/career-review",
          },
        },
        {
          icon: "i5acc57",
          title: "Career consultation services",
          text: "Strategy sessions for your next move.",
          link: {
            label: "Explore",
            href: "/career-consultation",
          },
        },
        {
          icon: "i5a4c79",
          title: "Career optimisation & writing",
          text: "Professional writing for your career.",
          link: {
            label: "Explore",
            href: "/career-writing",
          },
        },
      ],
      titleWidth: 720,
      title: "Other human career services",
    },
    {
      type: "note",
      text: "Human career services improve your preparation and positioning. They do not guarantee interviews, offers or employment.",
    },
    {
      type: "cta",
      title: "Get expert eyes on your career",
      lead: ["Book your first session today."],
      actions: [
        {
          label: "Book Now",
          href: "#pricing",
          variant: "yellow",
        },
        {
          label: "Explore AI Agents",
          href: "/ai-agents",
          variant: "ghost",
        },
      ],
    },
  ],
};
