import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "career-review",
  template: "career-service",
  title: "Career Review Services",
  description: "Career Review Services: human-led career services.",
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
          label: "Career Review Services",
        },
      ],
      title: "Expert eyes on **everything employers see**",
      lead: "Manual, detailed reviews of your CV, LinkedIn, portfolio, GitHub and projects by professionals who hire.",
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
      image: "/assets/images/photos/form.jpg",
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
          icon: "i471246",
          title: "Manual CV review",
          text: "Line-by-line feedback from an experienced reviewer.",
        },
        {
          icon: "i07e3e0",
          title: "Job-specific CV review",
          text: "Checked against the exact role you want.",
        },
        {
          icon: "i19e80c",
          title: "Manual LinkedIn review",
          text: "Headline, about, experience and visibility.",
        },
        {
          icon: "iea9c0c",
          title: "Manual portfolio review",
          text: "Story, structure and impact.",
        },
        {
          icon: "i9a792d",
          title: "GitHub review",
          text: "Repos, READMEs and contribution signals.",
        },
        {
          icon: "ie41bf0",
          title: "Project review",
          text: "Technical and presentation feedback.",
        },
        {
          icon: "iedfb2b",
          title: "Professional profile review",
          text: "Your whole online presence, together.",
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
          title: "Single review",
          plan: true,
          text: "One review of your choice.",
          list: ["Written feedback", "Priority fixes list", "3-day turnaround"],
          price: {
            amount: "$39",
            note: "one-off",
            yearly: "$39",
          },
          action: {
            label: "Book Review",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Review bundle",
          plan: true,
          text: "CV, LinkedIn and portfolio.",
          list: ["Three reviews", "30-min feedback call", "Before/after checklist"],
          price: {
            amount: "$99",
            note: "one-off",
            yearly: "$99",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Book Bundle",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Full profile",
          plan: true,
          text: "Everything employers see.",
          list: ["All seven reviews", "Two feedback calls", "Re-review after changes"],
          price: {
            amount: "$149",
            note: "one-off",
            yearly: "$149",
          },
          action: {
            label: "Book Full Profile",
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
