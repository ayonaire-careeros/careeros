import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "attract-jobs",
  template: "employer-solution",
  title: "Job Advertising & Talent Platform",
  description:
    "Reach qualified professionals, receive applications and manage your hiring process in one place.",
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
          href: "/attract",
        },
        {
          label: "Job Advertising & Talent Platform",
        },
      ],
      eyebrow: "ATTRACT · JOB ADVERTISING & TALENT PLATFORM",
      title: "Post a job and reach qualified applicants",
      lead: "Reach qualified professionals, receive applications and manage your hiring process in one place.",
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "green",
        },
        {
          label: "How It Works",
          href: "#how",
          variant: "outline",
        },
      ],
      chips: [
        "Job Advertising",
        "Applicant Management",
        "Talent Discovery",
        "Recruitment Pipeline",
      ],
      image: "/assets/images/photos/need.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "New applicants",
          value: "+38 this week",
          sub: "Product Designer role",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Listing reach",
          value: "Promoted",
          progress: 74,
        },
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "HIRING STARTS WITH THE RIGHT APPLICANTS",
      titleWidth: 940,
      title: "Most applications don’t fit the role",
      leadWidth: 760,
      lead: [
        "Too many irrelevant applications. Too few qualified candidates. Too much time spent sorting through CVs.",
        "Cavaliers OS helps you reach relevant professionals and organise your applicants from the start.",
      ],
      actions: [
        {
          label: "Start Attracting Talent",
          href: "/post-job",
          variant: "green",
        },
      ],
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "bento",
      cards: [
        {
          icon: "i79c6c0",
          title: "Job advertising",
          text: "Publish job opportunities with clear requirements, salary details and work arrangements.",
          span: 4,
        },
        {
          icon: "i44f264",
          title: "Talent discovery",
          text: "Make vacancies discoverable through the Cavaliers OS Job Marketplace.",
          span: 2,
        },
        {
          icon: "iedfb2b",
          title: "Applicant management",
          text: "Review candidate profiles, applications and hiring progress in one workspace.",
          span: 2,
        },
        {
          icon: "idfb441",
          title: "Candidate shortlisting",
          text: "Review applications against your hiring criteria and create candidate shortlists.",
          span: 2,
        },
        {
          icon: "i2554ca",
          title: "Recruitment pipeline",
          text: "Organise applicants through screening, interviews, offers and hiring stages.",
          span: 2,
        },
        {
          icon: "idfd41e",
          title: "Job promotion",
          text: "Explore additional promotion options for vacancies requiring wider reach.",
          span: 6,
        },
      ],
      eyebrow: "JOBS & TALENT PLATFORM",
      titleWidth: 720,
      title: "What’s included when you post",
    },
    {
      after: [{ label: "Post Your First Job", href: "/post-job", variant: "green" }],
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Post your job",
          text: "Add the title, requirements, location, salary and employment details.",
        },
        {
          num: "02",
          title: "Receive applications",
          text: "Candidates discover your vacancy and submit applications.",
        },
        {
          num: "03",
          title: "Review & shortlist",
          text: "Manage applicants, schedule interviews and move candidates through your hiring pipeline.",
        },
      ],
      eyebrow: "THREE SIMPLE STEPS",
      titleWidth: 720,
      title: "From job posting to your next hire",
      id: "how",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "AI & Machine Learning",
          plan: true,
          text: "AI Engineers · ML Engineers · LLM Engineers · AI Researchers",
        },
        {
          title: "Data & Analytics",
          plan: true,
          text: "Data Analysts · Data Scientists · Data Engineers · BI Analysts",
        },
        {
          title: "Software & Engineering",
          plan: true,
          text: "Frontend · Backend · Full-Stack · DevOps · Cloud · Cybersecurity",
        },
        {
          title: "Product & Design",
          plan: true,
          text: "Product Managers · UI/UX Designers · Product Designers",
        },
        {
          title: "Marketing & Sales",
          plan: true,
          text: "Digital Marketers · Growth Managers · Sales Professionals",
        },
        {
          title: "Business & Operations",
          plan: true,
          text: "Project Managers · Operations Professionals · Customer Support · Virtual Assistants",
          action: {
            label: "Browse Talent Categories",
            href: "/find-talent",
            variant: "outline",
          },
        },
      ],
      eyebrow: "TALENT ACROSS DIFFERENT PROFESSIONS",
      titleWidth: 860,
      title: "Find people with the skills you need",
      align: "center",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Standard Job Listing",
          plan: true,
          sub: "Get your vacancy published",
          text: "Post a job, receive applications and manage candidates.",
          action: {
            label: "Post a Job",
            href: "/post-job",
            variant: "outline",
          },
        },
        {
          title: "Promoted Job Listing",
          plan: true,
          sub: "Give your vacancy more visibility",
          text: "Explore additional promotion for roles requiring greater exposure.",
          action: {
            label: "Promote a Vacancy",
            href: "/job-promotion",
            variant: "yellow",
          },
        },
        {
          title: "Assisted Recruitment",
          plan: true,
          sub: "Need help finding qualified candidates?",
          text: "Get professional sourcing, screening and shortlisting support.",
          action: {
            label: "Request Talent Search",
            href: "/talent-search",
            variant: "outline",
          },
        },
      ],
      eyebrow: "FLEXIBLE OPTIONS FOR EVERY HIRING NEED",
      titleWidth: 860,
      title: "Choose how you want to advertise",
      align: "center",
    },
    {
      type: "note",
      inside: true,
      plain: "center",
      text: "Available features and fees depend on the selected plan and launch availability.",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN A JOB BOARD",
      title: "Better hiring starts here",
      actions: [
        {
          label: "Get Started",
          href: "/post-job",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Access to a career-focused Talent Network",
            text: "Reach professionals seeking jobs, career development and relevant work opportunities.",
          },
          {
            num: "02",
            title: "Specialist talent categories",
            text: "Advertise roles across AI, data, software, product, marketing and business operations.",
          },
          {
            num: "03",
            title: "Practical talent pipeline",
            text: "Our wider ecosystem includes eligible professionals from Ayonaire Academy and other talent channels.",
          },
          {
            num: "04",
            title: "Organised recruitment",
            text: "Manage applications, shortlists and candidate progress through one employer workspace.",
          },
          {
            num: "05",
            title: "Flexible hiring support",
            text: "Start with self-service job posting or request professional recruitment assistance.",
          },
          {
            num: "06",
            title: "Support beyond hiring",
            text: "Explore onboarding, global employment and HR management when your business needs them.",
          },
        ],
      },
    },
    {
      type: "table",
      tone: "white",
      eyebrow: "CHOOSE THE RIGHT APPROACH",
      titleWidth: 720,
      title: "Prefer to hire yourself or get help?",
      head: ["", "Job Advertising", "Talent Search"],
      rows: [
        ["Publish vacancies", "Yes", "As needed"],
        ["Receive applications", "Yes", "As applicable"],
        ["Candidate sourcing", "Employer-led", "Recruitment-assisted"],
        ["Screening", "Employer-led", "Supported"],
        ["Shortlisting", "Employer-led", "Supported"],
        ["Interviews", "Employer-led", "Coordinated support"],
      ],
    },
    {
      type: "split",
      tone: "cream",
      title: "Questions about job advertising",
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
            q: "How do I post a job on Cavaliers OS?",
            a: [
              "Create an employer account, complete the required approval steps and enter your vacancy details.",
            ],
          },
          {
            q: "Can I post remote and international jobs?",
            a: [
              "The platform is designed to support different work arrangements, including remote and international vacancies, subject to posting requirements.",
            ],
          },
          {
            q: "Can I manage applications on the platform?",
            a: [
              "Yes. The employer workspace is designed to organise applications, candidate profiles and recruitment stages.",
            ],
          },
          {
            q: "Can I search for professionals directly?",
            a: [
              "Talent discovery is available through the Talent & Freelancer Marketplace, subject to your account access.",
            ],
          },
          {
            q: "Can I promote my job listing?",
            a: ["Additional job promotion options may be available depending on your plan."],
          },
          {
            q: "Is job posting free?",
            a: [
              "Available plans, features and any applicable fees will be shown before you publish a vacancy.",
            ],
          },
          {
            q: "Do you screen applicants?",
            a: [
              "Employers can review applicants directly. Assisted screening is available through our Talent Search & Recruitment service.",
            ],
          },
          {
            q: "Can Cavaliers OS handle recruitment for me?",
            a: [
              "Yes. You can request sourcing, screening, shortlisting and interview coordination through Talent Search & Recruitment.",
            ],
          },
          {
            q: "How long does a job listing stay live?",
            a: [
              "Listing duration depends on the selected plan. You can close, pause or renew a vacancy from your employer dashboard.",
            ],
          },
          {
            q: "Can I advertise internships and graduate roles?",
            a: [
              "Yes. You can publish internships, graduate programmes and entry-level roles alongside experienced positions.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Your next great hire starts with a job post",
      lead: [
        "Get your vacancy in front of relevant professionals and manage applications with Cavaliers OS.",
      ],
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "yellow",
        },
        {
          label: "Speak to Our Team",
          href: "/post-job",
          variant: "ghost",
        },
      ],
    },
  ],
};
