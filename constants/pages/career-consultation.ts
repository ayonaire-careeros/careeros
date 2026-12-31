import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "career-consultation",
  template: "career-service",
  title: "Career Consultation Services",
  description: "Career Consultation Services: human-led career services.",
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
          label: "Career Consultation Services",
        },
      ],
      title: "Clarity for your **next career move**",
      lead: "One-on-one consultations on strategy, transitions, job search, positioning and offers with experienced career advisors.",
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
      image: "/assets/images/people/p6.jpg",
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
          icon: "i7595b6",
          title: "Career strategy consultation",
          text: "Where you are, where you want to go, and how.",
        },
        {
          icon: "i63371a",
          title: "Career transition consultation",
          text: "Change fields or roles with a plan.",
        },
        {
          icon: "i1efa86",
          title: "Job search strategy",
          text: "Target the right roles and channels.",
        },
        {
          icon: "i44f264",
          title: "Career direction consultation",
          text: "For when you’re not sure what’s next.",
        },
        {
          icon: "idfd41e",
          title: "Professional positioning",
          text: "How to present your value.",
        },
        {
          icon: "ibb9987",
          title: "Salary & offer consultation",
          text: "Evaluate and negotiate offers.",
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
          title: "Single session",
          plan: true,
          text: "60-minute consultation.",
          list: ["Pre-session questionnaire", "Written summary", "Action plan"],
          price: {
            amount: "$59",
            note: "one-off",
            yearly: "$59",
          },
          action: {
            label: "Book Session",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Strategy pack",
          plan: true,
          text: "Three sessions over 6 weeks.",
          list: ["Three consultations", "Personal roadmap", "Email support between sessions"],
          price: {
            amount: "$149",
            note: "one-off",
            yearly: "$149",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Book Pack",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Offer support",
          plan: true,
          text: "When an offer is on the table.",
          list: ["Offer evaluation", "Negotiation script", "Follow-up call"],
          price: {
            amount: "$89",
            note: "one-off",
            yearly: "$89",
          },
          action: {
            label: "Get Offer Help",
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
          icon: "ic2e545",
          title: "Career review services",
          text: "Expert reviews of your CV, LinkedIn and portfolio.",
          link: {
            label: "Explore",
            href: "/career-review",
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
        {
          icon: "i24cfea",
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
