import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "career-coaching",
  template: "career-service",
  title: "Career Coaching",
  description: "Career Coaching: human-led career services.",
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
        },
      ],
      title: "A coach in your corner, **every step of the way**",
      lead: "One-on-one coaching for interviews, transitions, job search and growth, before and after you get hired.",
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
      image: "/assets/images/people/p1.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Next available",
          value: "Tomorrow, 10:00",
          sub: "Online session",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Feedback",
          value: "Detailed & actionable",
          progress: 90,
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
          icon: "i1efa86",
          title: "One-on-one career coaching",
          text: "Regular sessions focused on your goals.",
        },
        {
          icon: "i953445",
          title: "Interview coaching",
          text: "Confidence and technique.",
        },
        {
          icon: "i63371a",
          title: "Career transition coaching",
          text: "Change direction with support.",
        },
        {
          icon: "idfb441",
          title: "Job search coaching",
          text: "Accountability and strategy.",
        },
        {
          icon: "i5b37d4",
          title: "Career growth coaching",
          text: "Promotions, influence and leadership.",
        },
        {
          icon: "i44f264",
          title: "Post-employment coaching",
          text: "Thrive in your first months in the role.",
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
          title: "Starter",
          plan: true,
          text: "Two sessions.",
          list: ["Goal-setting session", "Follow-up session", "Action plan"],
          price: {
            amount: "$89",
            note: "one-off",
            yearly: "$89",
          },
          action: {
            label: "Start Coaching",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Momentum",
          plan: true,
          text: "Six sessions over three months.",
          list: ["Six coaching sessions", "Unlimited messaging", "Progress reviews"],
          price: {
            amount: "$249",
            note: "one-off",
            yearly: "$249",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Start Momentum",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Leadership",
          plan: true,
          text: "For managers and senior professionals.",
          list: ["Ten sessions", "360° feedback debrief", "Leadership plan"],
          price: {
            amount: "$449",
            note: "one-off",
            yearly: "$449",
          },
          action: {
            label: "Talk to a Coach",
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
          icon: "i953445",
          title: "Interview services",
          text: "Mock interviews with real interviewers.",
          link: {
            label: "Explore",
            href: "/interview-services",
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
