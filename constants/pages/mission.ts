import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "mission",
  template: "company",
  title: "Our Mission",
  description: "Our mission: connect talent to opportunity and help every team work better.",
  blocks: [
    {
      type: "hero",
      variant: "center",
      dark: true,
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Our Mission",
        },
      ],
      title: "Make great work **accessible** to everyone, everywhere",
      lead: "Our mission is to connect skilled people with meaningful work and give every organisation the tools to hire, grow and manage its people well.",
      actions: [
        {
          label: "About Us",
          href: "/about",
          variant: "yellow",
        },
        {
          label: "Join the Team",
          href: "/careers",
          variant: "ghost",
        },
      ],
      strip: [
        "/assets/images/people/p2.jpg",
        "/assets/images/photos/in1.jpg",
        "/assets/images/photos/eng.jpg",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          title: "Open doors",
          text: "Give talented people a direct route to employers who need their skills, wherever they live.",
        },
        {
          icon: "ibb9987",
          title: "Raise the bar",
          text: "Help professionals build real, verifiable skills through projects, training and coaching.",
        },
        {
          icon: "i149ad4",
          title: "Remove friction",
          text: "Make hiring, employing and managing people simpler, faster and fairer.",
        },
      ],
      titleWidth: 720,
      title: "What the mission means in practice",
    },
    {
      type: "split",
      tone: "white",
      title: "Where we’re headed",
      lead: [
        "We’re building towards a world where finding the right job or the right hire takes days, not months.",
      ],
      image: "/assets/images/photos/case.jpg",
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "A trusted talent network",
            text: "Verified professionals and vetted employers, matched on real skills.",
          },
          {
            num: "02",
            title: "Careers that keep moving",
            text: "Support that continues long after the offer letter.",
          },
          {
            num: "03",
            title: "Workforce tools for every size",
            text: "From a five-person startup to a multi-country enterprise.",
          },
          {
            num: "04",
            title: "Responsible AI",
            text: "Explainable, reviewable AI that helps people decide rather than deciding for them.",
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Be part of what comes next",
      lead: ["Hire with us, grow with us or build with us."],
      actions: [
        {
          label: "Get Started",
          href: "/get-started",
          variant: "yellow",
        },
        {
          label: "See Open Roles",
          href: "/careers",
          variant: "ghost",
        },
      ],
    },
  ],
};
