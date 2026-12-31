import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "why-join",
  template: "company",
  title: "Why Join Cavaliers OS",
  description: "Why professionals and freelancers join the Cavaliers OS talent network.",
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
          label: "Why Join Cavaliers OS",
        },
      ],
      title: "Your next opportunity should find **you**",
      lead: "Join a vetted network where employers come looking for skills like yours. Get matched to roles, freelance projects and internships, and get support at every step of your career.",
      actions: [
        {
          label: "Join the Network",
          href: "/join-as-talent",
          variant: "green",
        },
        {
          label: "Browse Jobs",
          href: "/jobs",
          variant: "outline",
        },
      ],
      chips: ["Free to join", "Verified profiles", "Global employers"],
      image: "/assets/images/people/p3.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "New match",
          value: "Product Designer · Remote",
          sub: "Ember Learning",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Profile strength",
          value: "Ready to be seen",
          progress: 88,
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "Full-time roles",
        "Freelance projects",
        "Internships",
        "Remote work",
        "AI career agents",
        "Human coaching",
        "Industry projects",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          photo: "/assets/images/people/p1.jpg",
          title: "Employers come to you",
          text: "Approved profiles are visible to vetted companies hiring across Africa, Europe and North America.",
          span: 4,
        },
        {
          icon: "i7595b6",
          title: "Matched, not spammed",
          text: "We match you on skills, experience and preferences, so you see roles that fit.",
          span: 2,
        },
        {
          icon: "idfd41e",
          title: "AI that does the busywork",
          text: "Tailor résumés, write cover letters and prep for interviews in minutes.",
          span: 2,
        },
        {
          icon: "i893406",
          title: "Real humans on your side",
          text: "Career coaches, reviewers and recruiters who know the market.",
          span: 2,
        },
        {
          icon: "i7ad64d",
          title: "Proof of work that counts",
          text: "Industry-ready projects and internships that show what you can do.",
          span: 2,
        },
        {
          icon: "ia1aaca",
          title: "Freelance on your terms",
          text: "Win clients with better profiles, proposals and pricing.",
          span: 3,
        },
        {
          photo: "/assets/images/photos/in2.jpg",
          title: "Track every application",
          text: "One dashboard for applications, interviews and offers.",
          span: 3,
        },
        {
          icon: "i1efa86",
          title: "Grow after you’re hired",
          text: "Coaching for your first 90 days, promotions and career moves.",
          span: 6,
        },
      ],
      titleWidth: 720,
      title: "Why professionals stay on Cavaliers OS",
      lead: ["Everything you need to get noticed, get hired and keep growing, in one place."],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Create your account",
          text: "Sign up with your email and choose what you’re looking for.",
        },
        {
          num: "02",
          title: "Build your profile",
          text: "Add experience, skills, projects and links. Our AI helps you polish it.",
        },
        {
          num: "03",
          title: "Get reviewed",
          text: "Our team verifies profiles, usually within 48 hours.",
        },
        {
          num: "04",
          title: "Get matched",
          text: "Receive roles, projects and introductions that fit your goals.",
        },
      ],
      titleWidth: 720,
      title: "How joining works",
      lead: ["Registration is free. Approval keeps the network trusted for everyone."],
    },
    {
      type: "note",
      inside: true,
      text: "Registration does not mean automatic approval. Profiles are reviewed so employers can trust every match.",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "idfd41e",
          title: "AI career support agents",
          text: "Résumé, LinkedIn, portfolio and interview agents.",
          link: {
            label: "Explore",
            href: "/ai-agents",
          },
        },
        {
          icon: "i1efa86",
          title: "Career coaching",
          text: "One-on-one coaching with experienced professionals.",
          link: {
            label: "Explore",
            href: "/career-coaching",
          },
        },
        {
          icon: "i5acc57",
          title: "Job readiness & career transition training",
          text: "Job and work readiness training, end to end.",
          link: {
            label: "Explore",
            href: "/training",
          },
        },
        {
          icon: "icd4dbc",
          title: "Internship marketplace",
          text: "Get the experience employers keep asking for.",
          link: {
            label: "Explore",
            href: "/internships",
          },
        },
        {
          icon: "i7ad64d",
          title: "Industry-Ready Projects",
          text: "Build production-grade projects for your portfolio.",
          link: {
            label: "Explore",
            href: "/projects",
          },
        },
        {
          icon: "i44f264",
          title: "Job assistant & Job Search OS",
          text: "Your AI job assistant and application tracker.",
          link: {
            label: "Explore",
            href: "/job-search-os",
          },
        },
      ],
      titleWidth: 720,
      title: "Tools to help you stand out",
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
            q: "Is it free to join?",
            a: [
              "Yes. Creating a profile and applying to jobs is free. Some career services and AI agents are paid, and you only buy what you need.",
            ],
          },
          {
            q: "How long does approval take?",
            a: ["Our target is 48 hours or less. Complete profiles are reviewed fastest."],
          },
          {
            q: "Can freelancers join?",
            a: [
              "Absolutely. Freelancers can list services, get verified as experts and receive project invitations.",
            ],
          },
          {
            q: "Does joining guarantee a job?",
            a: [
              "No. We work hard to connect you with the right opportunities, but hiring decisions are always made by employers.",
            ],
          },
          {
            q: "What do I need to join?",
            a: [
              "An email address and a profile with your experience, skills and links. Our AI can help you polish it.",
            ],
          },
          {
            q: "Why is there an approval step?",
            a: [
              "Reviewing profiles keeps the network trusted, so employers can rely on every match.",
            ],
          },
          {
            q: "Who can see my profile?",
            a: ["Approved profiles are visible to vetted employers. You control what you share."],
          },
          {
            q: "Can I join if I’m a student or recent graduate?",
            a: [
              "Yes. Internships, industry-ready projects and training are built for people early in their careers.",
            ],
          },
          {
            q: "Can I find remote work?",
            a: ["Yes. Many roles and freelance projects are remote."],
          },
          {
            q: "What if my profile isn’t approved?",
            a: ["We’ll explain what to improve so you can update your profile and apply again."],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Ready to be found by the right employers?",
      lead: ["Create your free profile in minutes."],
      actions: [
        {
          label: "Join the Network",
          href: "/join-as-talent",
          variant: "yellow",
        },
        {
          label: "Explore Career Tools",
          href: "/ai-agents",
          variant: "ghost",
        },
      ],
    },
  ],
};
