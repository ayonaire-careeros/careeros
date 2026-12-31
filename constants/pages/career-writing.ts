import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "career-writing",
  template: "career-service",
  title: "Career Optimisation & Writing",
  description: "Career Optimisation & Writing: human-led career services.",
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
          label: "Career Optimisation & Writing",
        },
      ],
      title: "Words that make hiring managers **lean in**",
      lead: "Professional writers rewrite and optimise your CV, LinkedIn, bio, portfolio and case studies so your value is unmistakable.",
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
      image: "/assets/images/photos/in2.jpg",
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
          icon: "i07e3e0",
          title: "Professional CV rewrite",
          text: "Results-led and ATS-ready.",
        },
        {
          icon: "i24cfea",
          title: "Job-specific CV optimisation",
          text: "Tuned for a specific role.",
        },
        {
          icon: "iedfb2b",
          title: "LinkedIn profile optimisation",
          text: "Found by recruiters, remembered by them.",
        },
        {
          icon: "i19e80c",
          title: "LinkedIn about writing",
          text: "Your story in your voice.",
        },
        {
          icon: "i5a4c79",
          title: "Professional bio writing",
          text: "For talks, websites and proposals.",
        },
        {
          icon: "iea9c0c",
          title: "Portfolio content optimisation",
          text: "Clear, compelling project write-ups.",
        },
        {
          icon: "i7ad64d",
          title: "Project case study writing",
          text: "Problem, process, impact.",
        },
        {
          icon: "i496252",
          title: "Cover letter writing",
          text: "Personal, specific and short.",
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
          title: "Single document",
          plan: true,
          text: "One piece of writing.",
          list: ["Writer brief", "1 revision", "5-day delivery"],
          price: {
            amount: "$59",
            note: "one-off",
            yearly: "$59",
          },
          action: {
            label: "Order Now",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Career pack",
          plan: true,
          text: "CV, LinkedIn and cover letter.",
          list: ["Three documents", "2 revisions each", "Writer call"],
          price: {
            amount: "$179",
            note: "one-off",
            yearly: "$179",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Order Pack",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Portfolio pack",
          plan: true,
          text: "Bio and three case studies.",
          list: ["Professional bio", "3 case studies", "Portfolio structure advice"],
          price: {
            amount: "$229",
            note: "one-off",
            yearly: "$229",
          },
          action: {
            label: "Order Pack",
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
