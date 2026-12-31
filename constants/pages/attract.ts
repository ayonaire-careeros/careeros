import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "attract",
  template: "employer-solution",
  title: "Attract",
  description: "Attract: job advertising and talent attraction from Cavaliers OS.",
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
          label: "Attract",
        },
      ],
      title: "Be the employer good people **go looking for**",
      lead: "Attract brings together job advertising, targeted promotion, applicant matching and talent pipelines, so the strongest candidates see your roles first and apply with confidence.",
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "green",
        },
        {
          label: "Talk to Our Team",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: ["Job advertising", "Targeted promotion", "Qualified applicants", "Talent pipelines"],
      image: "/assets/images/photos/need.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "This week",
          value: "42 new applicants",
          sub: "18 strong matches",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Pipeline",
          value: "Warm candidates ready",
          progress: 72,
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "Post once",
        "Reach the right people",
        "Review the best first",
        "Keep great candidates close",
        "Hire faster",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          num: "01",
          title: "The right people never see the ad",
          tint: true,
          text: "Strong candidates are busy in their current jobs. Generic job boards rarely reach them.",
        },
        {
          num: "02",
          title: "Volume without fit",
          tint: true,
          text: "Hundreds of applications arrive, and only a handful match what you need.",
        },
        {
          num: "03",
          title: "Starting from zero every time",
          tint: true,
          text: "Each new vacancy begins with an empty list, even if you met great people last quarter.",
        },
      ],
      titleWidth: 720,
      title: "Why good roles stay open too long",
      lead: ["Most hiring delays start before the first interview."],
    },
    {
      type: "cards",
      backdrop: true,
      tone: "white",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i19e80c",
          title: "Job advertising & talent platform",
          text: "Post roles, build an employer profile and manage every applicant in one place.",
          link: {
            label: "Explore",
            href: "/attract-jobs",
          },
        },
        {
          icon: "ia1aaca",
          title: "Targeted job promotion",
          text: "Put your vacancy in front of the professionals most likely to apply.",
          link: {
            label: "Explore",
            href: "/job-promotion",
          },
        },
        {
          icon: "i91feca",
          title: "Qualified applicant attraction",
          text: "Match scores and screening that surface the strongest candidates first.",
          link: {
            label: "Explore",
            href: "/qualified-applicants",
          },
        },
        {
          icon: "i893406",
          title: "Talent pipeline development",
          text: "Keep promising people warm so your next hire starts with a shortlist.",
          link: {
            label: "Explore",
            href: "/talent-pipeline",
          },
        },
      ],
      titleWidth: 720,
      title: "Four ways Attract helps you hire",
      lead: ["Use one, or combine them for a steady flow of qualified candidates."],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Post",
          text: "Write or generate your job description and publish it in minutes.",
        },
        {
          num: "02",
          title: "Promote",
          text: "Choose who sees your role, by skill, level and location.",
        },
        {
          num: "03",
          title: "Review",
          text: "Ranked applicants with clear reasons why they match.",
        },
        {
          num: "04",
          title: "Keep",
          text: "Save great candidates to a pipeline for future roles.",
        },
      ],
      titleWidth: 720,
      title: "How Attract works",
    },
    {
      type: "stats",
      tone: "green",
      titleWidth: 720,
      title: "What employers get from Attract",
      footnote:
        "*Illustrative target based on targeted promotion; actual results vary by role and market.",
      items: [
        {
          value: "24 hrs",
          label: "To go live",
          text: "From draft to published role",
        },
        {
          value: "3×",
          label: "More relevant applicants",
          text: "Compared with untargeted ads*",
        },
        {
          value: "48 hrs",
          label: "Account review",
          text: "Target time for new employers",
        },
        {
          value: "1",
          label: "Dashboard",
          text: "Jobs, applicants and pipelines together",
        },
      ],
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
            q: "Do I need all four products?",
            a: [
              "No. Start with job advertising and add promotion, matching or pipelines whenever you need them.",
            ],
          },
          {
            q: "Is Attract the same as recruitment?",
            a: [
              "Attract helps candidates find you. If you want our recruiters to search, screen and shortlist for you, use Talent Search & Recruitment.",
            ],
          },
          {
            q: "How is pricing structured?",
            a: [
              "Pay per job post or choose a monthly plan. Promotion and pipeline features are included in Growth and Scale plans.",
            ],
          },
          {
            q: "Who is Attract for?",
            a: [
              "Any employer that wants more relevant applicants, from startups hiring their first team to larger organisations with ongoing hiring.",
            ],
          },
          {
            q: "How quickly can my vacancy go live?",
            a: [
              "Most job posts can be published the same day once your employer account is approved.",
            ],
          },
          {
            q: "Can I target specific locations or skills?",
            a: [
              "Yes. Targeted Job Promotion lets you focus your vacancy on the roles, skills and locations that matter to you.",
            ],
          },
          {
            q: "How do you improve applicant quality?",
            a: [
              "Qualified Applicant Attraction combines clear job content, targeted reach and matching so more of your applicants fit the role.",
            ],
          },
          {
            q: "What is a talent pipeline?",
            a: [
              "A pool of interested, pre-qualified candidates you can return to for future roles, so you don’t start every search from zero.",
            ],
          },
          {
            q: "Can I track how my vacancies perform?",
            a: [
              "Yes. Your dashboard shows views, applications and sources so you can see what’s working.",
            ],
          },
          {
            q: "Can I move from Attract to full recruitment later?",
            a: [
              "Yes. If a role proves hard to fill, our recruiters can take over the search through Talent Search & Recruitment.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Your next great hire is looking for a role like yours",
      lead: ["Make sure they find it."],
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "yellow",
        },
        {
          label: "See Pricing",
          href: "/pricing",
          variant: "ghost",
        },
      ],
    },
  ],
};
