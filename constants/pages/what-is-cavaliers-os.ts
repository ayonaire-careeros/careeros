import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "what-is-cavaliers-os",
  template: "company",
  title: "What Is Cavaliers OS?",
  description: "What Cavaliers OS is and how its products fit together.",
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
          label: "What Is Cavaliers OS?",
        },
      ],
      title: "What is **Cavaliers OS**?",
      lead: "Cavaliers OS is a connected set of products for attracting talent, hiring, employing, managing teams and building careers. Use one product or all of them, with one account.",
      actions: [
        {
          label: "See the Products",
          href: "#products",
          variant: "green",
        },
        {
          label: "Talk to Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      image: "/assets/images/people/sol-emp.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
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
          title: "Attract",
          text: "Advertise jobs, promote vacancies and build talent pipelines.",
          link: {
            label: "Explore Attract",
            href: "/attract-jobs",
          },
        },
        {
          icon: "i24cfea",
          title: "Discover",
          text: "Jobs, internships, freelance work and an AI job search OS.",
          link: {
            label: "Explore Discover",
            href: "/jobs",
          },
        },
        {
          icon: "i7ed6a3",
          title: "Hire",
          text: "Recruitment, specialist talent and a freelancer marketplace.",
          link: {
            label: "Explore Hire",
            href: "/talent-search",
          },
        },
        {
          icon: "iecd9a7",
          title: "Employ",
          text: "Employer of Record, outsourcing and global payroll.",
          link: {
            label: "Explore Employ",
            href: "/eor",
          },
        },
        {
          icon: "i9a792d",
          title: "Manage",
          text: "HR, payroll, attendance, performance and projects.",
          link: {
            label: "Explore Manage",
            href: "/hr",
          },
        },
        {
          icon: "idfd41e",
          title: "Build",
          text: "AI career agents, coaching, training and projects.",
          link: {
            label: "Explore Build",
            href: "/ai-agents",
          },
        },
      ],
      spaced: true,
      titleWidth: 720,
      title: "Six pillars, one system",
      lead: ["Each pillar solves a real problem on its own and connects to the others."],
      id: "products",
    },
    {
      type: "split",
      tone: "green",
      title: "How it fits together",
      lead: [
        "A hire made through recruitment flows straight into onboarding, payroll and performance. A professional’s training, projects and profile all feed the same record.",
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "One account, many products",
            text: "Sign in once. Switch between hiring, HR and career tools without new logins.",
          },
          {
            num: "02",
            title: "Shared, permissioned data",
            text: "Profiles, employee records and applications are shared only where you allow it.",
          },
          {
            num: "03",
            title: "Buy only what you need",
            text: "Each product is priced and available on its own. Bundle when it makes sense.",
          },
          {
            num: "04",
            title: "AI with humans in the loop",
            text: "AI speeds up screening, writing and matching. People stay in charge of decisions.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Questions, answered",
      lead: ["Can’t find what you’re looking for? Our team is happy to help."],
      actions: [
        {
          label: "Contact Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      side: {
        kind: "faq",
        items: [
          {
            q: "What is Cavaliers OS?",
            a: [
              "Cavaliers OS is one connected platform for hiring, careers and workforce management. Employers use it to attract, hire, employ and manage people. Professionals use it to find work, get job-ready and grow their careers.",
            ],
          },
          {
            q: "Who is it for?",
            a: [
              "Startups, growing companies, enterprises and agencies hiring talent, and the professionals, graduates and freelancers looking for their next opportunity.",
            ],
          },
          {
            q: "Do I have to use every product?",
            a: [
              "No. Every product works on its own. Start with the one you need and add more later. They share one account, so nothing has to be set up twice.",
            ],
          },
          {
            q: "Which countries do you support?",
            a: [
              "We focus on Africa and the global companies that hire from it. Employer of Record and payroll coverage depends on the countries we and our partners support, so ask us about yours.",
            ],
          },
          {
            q: "How quickly can I get started?",
            a: [
              "Most accounts are reviewed within 48 hours. Recruitment briefs are usually picked up within one business day.",
            ],
          },
          {
            q: "Is Cavaliers OS a recruitment agency?",
            a: [
              "Recruitment is one part of it. Cavaliers OS also includes job advertising, a talent marketplace, Employer of Record, HR software and career tools.",
            ],
          },
          {
            q: "Is it for employers or job seekers?",
            a: [
              "Both. Employers use it to attract, hire, employ and manage people, and professionals use it to find opportunities and grow their careers.",
            ],
          },
          {
            q: "Do I need separate accounts for each product?",
            a: ["No. One account gives you access to every product you choose to use."],
          },
          {
            q: "How does Cavaliers OS use AI?",
            a: [
              "AI helps with screening, writing and matching. People stay in charge of decisions.",
            ],
          },
          {
            q: "How do I get started?",
            a: [
              "Create a free account, or schedule a call and we’ll show you the right place to start.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "See where Cavaliers OS fits for you",
      lead: ["Tell us what you’re trying to do and we’ll show you the right place to start."],
      actions: [
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "yellow",
        },
        {
          label: "Get Started",
          href: "/get-started",
          variant: "ghost",
        },
      ],
    },
  ],
};
