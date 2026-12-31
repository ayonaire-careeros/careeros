import type { FreelancerProfile } from "@/types/profile";

// Public freelancer profiles, in the order they appear in "Similar freelancers"
export const freelancerProfiles: FreelancerProfile[] = [
  {
    id: "tunde-adeyemi",
    name: "Tunde Adeyemi",
    role: "Full-Stack Developer",
    image: "/assets/images/people/p2.jpg",
    city: "Lagos",
    country: "Nigeria",
    category: "Engineering",
    skills: ["React", "Node.js", "TypeScript", "AWS", "PostgreSQL"],
    rate: 35,
    rating: 4.9,
    jobsDone: 21,
    level: "Expert",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Builds and ships web products end to end, from database design to polished React interfaces.",
    years: 4,
    languages: ["English"],
    responseTime: "≈ 30 min",
    about:
      "Builds and ships web products end to end, from database design to polished React interfaces. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 280,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1400,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Lumen Health",
        tags: ["React", "Node.js"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Brightpath",
        tags: ["Node.js", "TypeScript"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Sendwave Labs",
        tags: ["TypeScript", "AWS"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Head of Product",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Full-Stack Developer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Full-Stack Developer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "amina-bello",
    name: "Amina Bello",
    role: "Product Designer",
    image: "/assets/images/people/p1.jpg",
    city: "Abuja",
    country: "Nigeria",
    category: "Product & Design",
    skills: ["Figma", "UI/UX", "Design Systems", "Prototyping", "User Research"],
    rate: 30,
    rating: 4.8,
    jobsDone: 17,
    level: "Intermediate",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Designs clear, accessible product flows for fintech and health apps, with research behind every decision.",
    years: 9,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Designs clear, accessible product flows for fintech and health apps, with research behind every decision. 9 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "UX review",
        description: "A heuristic review of one flow with annotated fixes, ranked by impact",
        days: 3,
        price: 240,
      },
      {
        title: "Flow redesign",
        description: "Research-backed redesign of one key flow, with a clickable prototype",
        days: 10,
        price: 1200,
      },
      {
        title: "Product design",
        description: "Full app design with a component library and developer handover",
        days: 28,
        price: 3600,
      },
    ],
    portfolio: [
      {
        title: "Onboarding redesign for a payments app",
        client: "Sendwave Labs",
        tags: ["Figma", "UI/UX"],
      },
      {
        title: "Patient booking flow for a clinic group",
        client: "Payline Africa",
        tags: ["UI/UX", "Design Systems"],
      },
      {
        title: "Design system for a SaaS dashboard",
        client: "StayEasy",
        tags: ["Design Systems", "Prototyping"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Founder",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Product Designer",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior Product Designer",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "kwame-owusu",
    name: "Kwame Owusu",
    role: "Data Analyst",
    image: "/assets/images/people/p6.jpg",
    city: "Accra",
    country: "Ghana",
    category: "Data",
    skills: ["SQL", "Power BI", "Python", "Excel", "Tableau"],
    rate: 28,
    rating: 4.7,
    jobsDone: 26,
    level: "Intermediate",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Turns messy operational data into dashboards that leadership teams actually use every week.",
    years: 5,
    languages: ["English"],
    responseTime: "≈ 1 hr",
    about:
      "Turns messy operational data into dashboards that leadership teams actually use every week. 5 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Quick insight",
        description: "One cleaned dataset and a short report answering a single business question",
        days: 4,
        price: 220,
      },
      {
        title: "Dashboard build",
        description: "A live dashboard on your data with up to 8 views and refresh set up",
        days: 10,
        price: 1120,
      },
      {
        title: "Data foundation",
        description: "Pipelines, a documented model layer and dashboards for each team",
        days: 25,
        price: 3360,
      },
    ],
    portfolio: [
      {
        title: "Sales dashboard for a 40-store retailer",
        client: "Sendwave Labs",
        tags: ["SQL", "Power BI"],
      },
      {
        title: "Churn analysis for a subscription app",
        client: "Payline Africa",
        tags: ["Power BI", "Python"],
      },
      {
        title: "Finance reporting pipeline",
        client: "StayEasy",
        tags: ["Python", "Excel"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Operations Lead",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Data Analyst",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior Data Analyst",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "zainab-kamara",
    name: "Zainab Kamara",
    role: "AI Engineer",
    image: "/assets/images/people/p3.jpg",
    city: "Nairobi",
    country: "Kenya",
    category: "AI & ML",
    skills: ["Python", "LLMs", "LangChain", "RAG", "FastAPI"],
    rate: 45,
    rating: 5.0,
    jobsDone: 12,
    level: "Expert",
    availability: "Available next week",
    verified: true,
    workType: "Part-time",
    bio: "Builds retrieval-augmented assistants and AI agents that are tested, monitored and production-ready.",
    years: 5,
    languages: ["English", "Swahili"],
    responseTime: "≈ 2 hrs",
    about:
      "Builds retrieval-augmented assistants and AI agents that are tested, monitored and production-ready. 5 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Discovery sprint",
        description:
          "Audit your data and use case, then a written plan with model options and costs",
        days: 5,
        price: 360,
      },
      {
        title: "Working prototype",
        description: "A tested assistant or model on your data, with an evaluation report",
        days: 14,
        price: 1800,
      },
      {
        title: "Production launch",
        description: "Deployed, monitored service with guardrails, docs and a handover call",
        days: 30,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Support assistant for a fintech help centre",
        client: "Kora Logistics",
        tags: ["Python", "LLMs"],
      },
      {
        title: "Document search for a legal team",
        client: "Lumen Health",
        tags: ["LLMs", "LangChain"],
      },
      {
        title: "Demand forecast for a retail chain",
        client: "Brightpath",
        tags: ["LangChain", "RAG"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "Sendwave Labs",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Payline Africa",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "AI Engineer",
        company: "StayEasy",
        years: "2023 – now",
      },
      {
        title: "Junior AI Engineer",
        company: "Moniq Retail",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "grace-mensah",
    name: "Grace Mensah",
    role: "Growth Marketer",
    image: "/assets/images/people/p5.jpg",
    city: "Kumasi",
    country: "Ghana",
    category: "Sales & Growth",
    skills: ["SEO", "Google Ads", "Social Media", "Email Marketing", "Analytics"],
    rate: 25,
    rating: 4.6,
    jobsDone: 33,
    level: "Intermediate",
    availability: "Available now",
    verified: false,
    workType: "Full-time",
    bio: "Plans and runs acquisition campaigns for consumer brands, with weekly reporting on what is working.",
    years: 4,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Plans and runs acquisition campaigns for consumer brands, with weekly reporting on what is working. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Channel audit",
        description: "Review of your current channels with a 30-day action plan",
        days: 3,
        price: 200,
      },
      {
        title: "Campaign launch",
        description: "One campaign planned, built and run for two weeks, with reporting",
        days: 14,
        price: 1000,
      },
      {
        title: "Monthly growth",
        description: "Ongoing campaigns, weekly reports and a monthly strategy call",
        days: 30,
        price: 3000,
      },
    ],
    portfolio: [
      {
        title: "Paid social launch for a D2C brand",
        client: "Lumen Health",
        tags: ["SEO", "Google Ads"],
      },
      {
        title: "Outbound programme for a B2B SaaS",
        client: "Brightpath",
        tags: ["Google Ads", "Social Media"],
      },
      {
        title: "SEO content plan for an edtech",
        client: "Sendwave Labs",
        tags: ["Social Media", "Email Marketing"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Growth Marketer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Growth Marketer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "david-eze",
    name: "David Eze",
    role: "Sales Development Rep",
    image: "/assets/images/people/t1.jpg",
    city: "Port Harcourt",
    country: "Nigeria",
    category: "Sales & Growth",
    skills: ["Outbound", "HubSpot", "Cold Email", "Lead Generation"],
    rate: 20,
    rating: 4.7,
    jobsDone: 15,
    level: "Intermediate",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Books qualified meetings for B2B SaaS teams through researched, personal outbound sequences.",
    years: 6,
    languages: ["English"],
    responseTime: "≈ 1 hr",
    about:
      "Books qualified meetings for B2B SaaS teams through researched, personal outbound sequences. 6 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Channel audit",
        description: "Review of your current channels with a 30-day action plan",
        days: 3,
        price: 160,
      },
      {
        title: "Campaign launch",
        description: "One campaign planned, built and run for two weeks, with reporting",
        days: 14,
        price: 800,
      },
      {
        title: "Monthly growth",
        description: "Ongoing campaigns, weekly reports and a monthly strategy call",
        days: 30,
        price: 2400,
      },
    ],
    portfolio: [
      {
        title: "Paid social launch for a D2C brand",
        client: "Sendwave Labs",
        tags: ["Outbound", "HubSpot"],
      },
      {
        title: "Outbound programme for a B2B SaaS",
        client: "Payline Africa",
        tags: ["HubSpot", "Cold Email"],
      },
      {
        title: "SEO content plan for an edtech",
        client: "StayEasy",
        tags: ["Cold Email", "Lead Generation"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Operations Lead",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Sales Development Rep",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior Sales Development Rep",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "lerato-dlamini",
    name: "Lerato Dlamini",
    role: "Virtual Assistant",
    image: "/assets/images/people/t2.jpg",
    city: "Johannesburg",
    country: "South Africa",
    category: "Other",
    skills: ["Calendar Management", "Email", "Notion", "Customer Support"],
    rate: 12,
    rating: 4.9,
    jobsDone: 40,
    level: "Entry",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Keeps founders organised: inbox, calendar, travel and the small tasks that eat up a week.",
    years: 9,
    languages: ["English", "Zulu"],
    responseTime: "≈ 2 hrs",
    about:
      "Keeps founders organised: inbox, calendar, travel and the small tasks that eat up a week. 9 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Starter task",
        description: "A defined task delivered with notes, so you can see the quality first",
        days: 2,
        price: 100,
      },
      {
        title: "Standard scope",
        description: "A larger piece of work with two rounds of changes included",
        days: 7,
        price: 480,
      },
      {
        title: "Monthly support",
        description: "Ongoing help each week with a shared tracker and weekly check-ins",
        days: 30,
        price: 1440,
      },
    ],
    portfolio: [
      {
        title: "Inbox and calendar system for a founder",
        client: "StayEasy",
        tags: ["Calendar Management", "Email"],
      },
      {
        title: "Help centre articles for a SaaS",
        client: "Moniq Retail",
        tags: ["Email", "Notion"],
      },
      {
        title: "Weekly operations tracker for an agency",
        client: "CarePoint",
        tags: ["Notion", "Customer Support"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Kora Logistics",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "Lumen Health",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Virtual Assistant",
        company: "Brightpath",
        years: "2023 – now",
      },
      {
        title: "Virtual Assistant",
        company: "Sendwave Labs",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "chidi-okafor",
    name: "Chidi Okafor",
    role: "Mobile Developer",
    image: "/assets/images/people/t3.jpg",
    city: "Enugu",
    country: "Nigeria",
    category: "Engineering",
    skills: ["React Native", "Flutter", "TypeScript", "Firebase"],
    rate: 32,
    rating: 4.8,
    jobsDone: 14,
    level: "Expert",
    availability: "Available next week",
    verified: true,
    workType: "Part-time",
    bio: "Ships cross-platform mobile apps with offline support, push notifications and clean release processes.",
    years: 6,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Ships cross-platform mobile apps with offline support, push notifications and clean release processes. 6 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 260,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1280,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 3840,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Lumen Health",
        tags: ["React Native", "Flutter"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Brightpath",
        tags: ["Flutter", "TypeScript"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Sendwave Labs",
        tags: ["TypeScript", "Firebase"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mobile Developer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Mobile Developer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "fatima-sule",
    name: "Fatima Sule",
    role: "Data Scientist",
    image: "",
    city: "Kano",
    country: "Nigeria",
    category: "Data",
    skills: ["Python", "Machine Learning", "SQL", "Scikit-learn", "Power BI"],
    rate: 38,
    rating: 4.8,
    jobsDone: 11,
    level: "Expert",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Builds churn, demand and pricing models and explains the results in plain business language.",
    years: 4,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Builds churn, demand and pricing models and explains the results in plain business language. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Quick insight",
        description: "One cleaned dataset and a short report answering a single business question",
        days: 4,
        price: 300,
      },
      {
        title: "Dashboard build",
        description: "A live dashboard on your data with up to 8 views and refresh set up",
        days: 10,
        price: 1520,
      },
      {
        title: "Data foundation",
        description: "Pipelines, a documented model layer and dashboards for each team",
        days: 25,
        price: 4560,
      },
    ],
    portfolio: [
      {
        title: "Sales dashboard for a 40-store retailer",
        client: "Payline Africa",
        tags: ["Python", "Machine Learning"],
      },
      {
        title: "Churn analysis for a subscription app",
        client: "StayEasy",
        tags: ["Machine Learning", "SQL"],
      },
      {
        title: "Finance reporting pipeline",
        client: "Moniq Retail",
        tags: ["SQL", "Scikit-learn"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Data Scientist",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior Data Scientist",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "samuel-njoroge",
    name: "Samuel Njoroge",
    role: "DevOps Engineer",
    image: "",
    city: "Mombasa",
    country: "Kenya",
    category: "Engineering",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
    rate: 42,
    rating: 4.9,
    jobsDone: 18,
    level: "Expert",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "Sets up reliable cloud infrastructure, automated deployments and monitoring for growing teams.",
    years: 4,
    languages: ["English", "Swahili"],
    responseTime: "≈ 2 hrs",
    about:
      "Sets up reliable cloud infrastructure, automated deployments and monitoring for growing teams. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 340,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1680,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 5040,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Kora Logistics",
        tags: ["AWS", "Docker"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Lumen Health",
        tags: ["Docker", "Kubernetes"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Brightpath",
        tags: ["Kubernetes", "Terraform"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "Sendwave Labs",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Payline Africa",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "DevOps Engineer",
        company: "StayEasy",
        years: "2023 – now",
      },
      {
        title: "Junior DevOps Engineer",
        company: "Moniq Retail",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "ngozi-uche",
    name: "Ngozi Uche",
    role: "Content Writer",
    image: "",
    city: "Ibadan",
    country: "Nigeria",
    category: "Other",
    skills: ["Content Writing", "SEO", "B2B SaaS", "Copywriting"],
    rate: 18,
    rating: 4.6,
    jobsDone: 29,
    level: "Intermediate",
    availability: "Available now",
    verified: false,
    workType: "Full-time",
    bio: "Writes long-form articles and landing pages for SaaS and fintech companies, from keyword brief to final draft.",
    years: 10,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Writes long-form articles and landing pages for SaaS and fintech companies, from keyword brief to final draft. 10 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Starter task",
        description: "A defined task delivered with notes, so you can see the quality first",
        days: 2,
        price: 140,
      },
      {
        title: "Standard scope",
        description: "A larger piece of work with two rounds of changes included",
        days: 7,
        price: 720,
      },
      {
        title: "Monthly support",
        description: "Ongoing help each week with a shared tracker and weekly check-ins",
        days: 30,
        price: 2160,
      },
    ],
    portfolio: [
      {
        title: "Inbox and calendar system for a founder",
        client: "Payline Africa",
        tags: ["Content Writing", "SEO"],
      },
      {
        title: "Help centre articles for a SaaS",
        client: "StayEasy",
        tags: ["SEO", "B2B SaaS"],
      },
      {
        title: "Weekly operations tracker for an agency",
        client: "Moniq Retail",
        tags: ["B2B SaaS", "Copywriting"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Content Writer",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior Content Writer",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "yaw-boateng",
    name: "Yaw Boateng",
    role: "Frontend Developer",
    image: "",
    city: "Accra",
    country: "Ghana",
    category: "Engineering",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    rate: 26,
    rating: 4.5,
    jobsDone: 9,
    level: "Entry",
    availability: "Available now",
    verified: false,
    workType: "Full-time",
    bio: "Builds fast, accessible marketing sites and dashboards with React and Next.js.",
    years: 9,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "Builds fast, accessible marketing sites and dashboards with React and Next.js. 9 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 210,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1040,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 3120,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "StayEasy",
        tags: ["React", "Next.js"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Moniq Retail",
        tags: ["Next.js", "TypeScript"],
      },
      {
        title: "Internal admin tool for operations",
        client: "CarePoint",
        tags: ["TypeScript", "Tailwind CSS"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Kora Logistics",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "Lumen Health",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Frontend Developer",
        company: "Brightpath",
        years: "2023 – now",
      },
      {
        title: "Frontend Developer",
        company: "Sendwave Labs",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t0",
    name: "Amara Okafor",
    role: "Senior AI Engineer",
    image: "",
    city: "Lagos",
    country: "Nigeria",
    category: "AI & ML",
    skills: ["LLMs", "RAG", "Python", "LangGraph"],
    rate: 65,
    rating: 4.9,
    jobsDone: 21,
    level: "Senior",
    availability: "Available now",
    verified: true,
    workType: "Contract",
    bio: "11 years building LLMs and RAG solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 11,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "11 years building LLMs and RAG solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 11 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Discovery sprint",
        description:
          "Audit your data and use case, then a written plan with model options and costs",
        days: 5,
        price: 520,
      },
      {
        title: "Working prototype",
        description: "A tested assistant or model on your data, with an evaluation report",
        days: 14,
        price: 2600,
      },
      {
        title: "Production launch",
        description: "Deployed, monitored service with guardrails, docs and a handover call",
        days: 30,
        price: 7800,
      },
    ],
    portfolio: [
      {
        title: "Support assistant for a fintech help centre",
        client: "Payline Africa",
        tags: ["LLMs", "RAG"],
      },
      {
        title: "Document search for a legal team",
        client: "StayEasy",
        tags: ["RAG", "Python"],
      },
      {
        title: "Demand forecast for a retail chain",
        client: "Moniq Retail",
        tags: ["Python", "LangGraph"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Marketing Director",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Engineering Manager",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior AI Engineer",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior AI Engineer",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t1",
    name: "Tunde Owusu",
    role: "Senior ML Engineer",
    image: "",
    city: "Nairobi",
    country: "Kenya",
    category: "AI & ML",
    skills: ["PyTorch", "MLOps", "AWS SageMaker"],
    rate: 30,
    rating: 4.6,
    jobsDone: 8,
    level: "Senior",
    availability: "Part time only",
    verified: true,
    workType: "Freelance",
    bio: "9 years building PyTorch and MLOps solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 9,
    languages: ["English", "Swahili"],
    responseTime: "≈ 2 hrs",
    about:
      "9 years building PyTorch and MLOps solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 9 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Discovery sprint",
        description:
          "Audit your data and use case, then a written plan with model options and costs",
        days: 5,
        price: 240,
      },
      {
        title: "Working prototype",
        description: "A tested assistant or model on your data, with an evaluation report",
        days: 14,
        price: 1200,
      },
      {
        title: "Production launch",
        description: "Deployed, monitored service with guardrails, docs and a handover call",
        days: 30,
        price: 3600,
      },
    ],
    portfolio: [
      {
        title: "Support assistant for a fintech help centre",
        client: "Sendwave Labs",
        tags: ["PyTorch", "MLOps"],
      },
      {
        title: "Document search for a legal team",
        client: "Payline Africa",
        tags: ["MLOps", "AWS SageMaker"],
      },
      {
        title: "Demand forecast for a retail chain",
        client: "StayEasy",
        tags: ["AWS SageMaker"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Founder",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior ML Engineer",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior ML Engineer",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t2",
    name: "Zanele Sow",
    role: "Senior Computer Vision Engineer",
    image: "",
    city: "Accra",
    country: "Ghana",
    category: "AI & ML",
    skills: ["OpenCV", "YOLO", "TensorRT"],
    rate: 45,
    rating: 4.9,
    jobsDone: 16,
    level: "Senior",
    availability: "Part time only",
    verified: true,
    workType: "Freelance",
    bio: "7 years building OpenCV and YOLO solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 7,
    languages: ["English"],
    responseTime: "≈ 30 min",
    about:
      "7 years building OpenCV and YOLO solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 7 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Discovery sprint",
        description:
          "Audit your data and use case, then a written plan with model options and costs",
        days: 5,
        price: 360,
      },
      {
        title: "Working prototype",
        description: "A tested assistant or model on your data, with an evaluation report",
        days: 14,
        price: 1800,
      },
      {
        title: "Production launch",
        description: "Deployed, monitored service with guardrails, docs and a handover call",
        days: 30,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Support assistant for a fintech help centre",
        client: "Moniq Retail",
        tags: ["OpenCV", "YOLO"],
      },
      {
        title: "Document search for a legal team",
        client: "CarePoint",
        tags: ["YOLO", "TensorRT"],
      },
      {
        title: "Demand forecast for a retail chain",
        client: "Kora Logistics",
        tags: ["TensorRT"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "Lumen Health",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Operations Lead",
        company: "Brightpath",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Computer Vision Engineer",
        company: "Sendwave Labs",
        years: "2023 – now",
      },
      {
        title: "Junior Computer Vision Engineer",
        company: "Payline Africa",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t3",
    name: "Kofi Mensah",
    role: "Mid Data Scientist",
    image: "",
    city: "Cape Town",
    country: "South Africa",
    category: "Data",
    skills: ["Python", "Forecasting", "Experimentation"],
    rate: 45,
    rating: 4.7,
    jobsDone: 34,
    level: "Mid",
    availability: "Part time only",
    verified: true,
    workType: "Full-time",
    bio: "4 years building Python and Forecasting solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 4,
    languages: ["English", "Zulu"],
    responseTime: "≈ 2 hrs",
    about:
      "4 years building Python and Forecasting solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Quick insight",
        description: "One cleaned dataset and a short report answering a single business question",
        days: 4,
        price: 360,
      },
      {
        title: "Dashboard build",
        description: "A live dashboard on your data with up to 8 views and refresh set up",
        days: 10,
        price: 1800,
      },
      {
        title: "Data foundation",
        description: "Pipelines, a documented model layer and dashboards for each team",
        days: 25,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Sales dashboard for a 40-store retailer",
        client: "StayEasy",
        tags: ["Python", "Forecasting"],
      },
      {
        title: "Churn analysis for a subscription app",
        client: "Moniq Retail",
        tags: ["Forecasting", "Experimentation"],
      },
      {
        title: "Finance reporting pipeline",
        client: "CarePoint",
        tags: ["Experimentation"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Kora Logistics",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "Lumen Health",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid Data Scientist",
        company: "Brightpath",
        years: "2023 – now",
      },
      {
        title: "Junior Data Scientist",
        company: "Sendwave Labs",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t4",
    name: "Fatima Achieng",
    role: "Senior Data Engineer",
    image: "",
    city: "Kigali",
    country: "Rwanda",
    category: "Data",
    skills: ["Spark", "Airflow", "dbt", "BigQuery"],
    rate: 35,
    rating: 5.0,
    jobsDone: 37,
    level: "Senior",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "6 years building Spark and Airflow solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 6,
    languages: ["English", "French"],
    responseTime: "≈ 1 hr",
    about:
      "6 years building Spark and Airflow solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 6 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Quick insight",
        description: "One cleaned dataset and a short report answering a single business question",
        days: 4,
        price: 280,
      },
      {
        title: "Dashboard build",
        description: "A live dashboard on your data with up to 8 views and refresh set up",
        days: 10,
        price: 1400,
      },
      {
        title: "Data foundation",
        description: "Pipelines, a documented model layer and dashboards for each team",
        days: 25,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Sales dashboard for a 40-store retailer",
        client: "Moniq Retail",
        tags: ["Spark", "Airflow"],
      },
      {
        title: "Churn analysis for a subscription app",
        client: "CarePoint",
        tags: ["Airflow", "dbt"],
      },
      {
        title: "Finance reporting pipeline",
        client: "Kora Logistics",
        tags: ["dbt", "BigQuery"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Head of Product",
        company: "Lumen Health",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Brightpath",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Data Engineer",
        company: "Sendwave Labs",
        years: "2023 – now",
      },
      {
        title: "Junior Data Engineer",
        company: "Payline Africa",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t5",
    name: "David Kamau",
    role: "Mid Data Analyst",
    image: "",
    city: "Cairo",
    country: "Egypt",
    category: "Data",
    skills: ["SQL", "Power BI", "Excel"],
    rate: 45,
    rating: 5.0,
    jobsDone: 12,
    level: "Mid",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "4 years building SQL and Power BI solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 4,
    languages: ["English", "Arabic"],
    responseTime: "≈ 1 hr",
    about:
      "4 years building SQL and Power BI solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Quick insight",
        description: "One cleaned dataset and a short report answering a single business question",
        days: 4,
        price: 360,
      },
      {
        title: "Dashboard build",
        description: "A live dashboard on your data with up to 8 views and refresh set up",
        days: 10,
        price: 1800,
      },
      {
        title: "Data foundation",
        description: "Pipelines, a documented model layer and dashboards for each team",
        days: 25,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Sales dashboard for a 40-store retailer",
        client: "Payline Africa",
        tags: ["SQL", "Power BI"],
      },
      {
        title: "Churn analysis for a subscription app",
        client: "StayEasy",
        tags: ["Power BI", "Excel"],
      },
      {
        title: "Finance reporting pipeline",
        client: "Moniq Retail",
        tags: ["Excel"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Head of Product",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid Data Analyst",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior Data Analyst",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t6",
    name: "Ngozi Eze",
    role: "Senior Backend Engineer",
    image: "",
    city: "Abuja",
    country: "Nigeria",
    category: "Engineering",
    skills: ["Node.js", "Go", "PostgreSQL"],
    rate: 40,
    rating: 4.9,
    jobsDone: 36,
    level: "Senior",
    availability: "Part time only",
    verified: true,
    workType: "Full-time",
    bio: "6 years building Node.js and Go solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 6,
    languages: ["English"],
    responseTime: "≈ 30 min",
    about:
      "6 years building Node.js and Go solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 6 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 320,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1600,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 4800,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Brightpath",
        tags: ["Node.js", "Go"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Sendwave Labs",
        tags: ["Go", "PostgreSQL"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Payline Africa",
        tags: ["PostgreSQL"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Operations Lead",
        company: "Moniq Retail",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Backend Engineer",
        company: "CarePoint",
        years: "2023 – now",
      },
      {
        title: "Junior Backend Engineer",
        company: "Kora Logistics",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t7",
    name: "Samuel Mwangi",
    role: "Senior Frontend Engineer",
    image: "",
    city: "Johannesburg",
    country: "South Africa",
    category: "Engineering",
    skills: ["React", "TypeScript", "Tailwind"],
    rate: 65,
    rating: 4.9,
    jobsDone: 36,
    level: "Senior",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Contract",
    bio: "9 years building React and TypeScript solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 9,
    languages: ["English", "Zulu"],
    responseTime: "≈ 1 hr",
    about:
      "9 years building React and TypeScript solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 9 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 520,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 2600,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 7800,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Lumen Health",
        tags: ["React", "TypeScript"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Brightpath",
        tags: ["TypeScript", "Tailwind"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Sendwave Labs",
        tags: ["Tailwind"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Operations Lead",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Marketing Director",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Frontend Engineer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Frontend Engineer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t8",
    name: "Aisha Dlamini",
    role: "Senior Full-Stack Engineer",
    image: "",
    city: "Remote",
    country: "",
    category: "Engineering",
    skills: ["Next.js", "Django", "AWS"],
    rate: 35,
    rating: 4.6,
    jobsDone: 28,
    level: "Senior",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Freelance",
    bio: "10 years building Next.js and Django solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 10,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "10 years building Next.js and Django solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 10 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 280,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1400,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Moniq Retail",
        tags: ["Next.js", "Django"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "CarePoint",
        tags: ["Django", "AWS"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Kora Logistics",
        tags: ["AWS"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Marketing Director",
        company: "Lumen Health",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Engineering Manager",
        company: "Brightpath",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Full-Stack Engineer",
        company: "Sendwave Labs",
        years: "2023 – now",
      },
      {
        title: "Junior Full-Stack Engineer",
        company: "Payline Africa",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t9",
    name: "Thabo Nkosi",
    role: "Mid DevOps Engineer",
    image: "",
    city: "Lagos",
    country: "Nigeria",
    category: "Engineering",
    skills: ["Kubernetes", "Terraform", "CI/CD"],
    rate: 55,
    rating: 5.0,
    jobsDone: 27,
    level: "Mid",
    availability: "Available now",
    verified: true,
    workType: "Freelance",
    bio: "5 years building Kubernetes and Terraform solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 5,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "5 years building Kubernetes and Terraform solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 5 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 440,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 2200,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 6600,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Brightpath",
        tags: ["Kubernetes", "Terraform"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Sendwave Labs",
        tags: ["Terraform", "CI/CD"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Payline Africa",
        tags: ["CI/CD"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Marketing Director",
        company: "StayEasy",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Engineering Manager",
        company: "Moniq Retail",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid DevOps Engineer",
        company: "CarePoint",
        years: "2023 – now",
      },
      {
        title: "Junior DevOps Engineer",
        company: "Kora Logistics",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t10",
    name: "Grace Obi",
    role: "Senior Mobile Engineer",
    image: "",
    city: "Nairobi",
    country: "Kenya",
    category: "Engineering",
    skills: ["Flutter", "React Native", "Swift"],
    rate: 45,
    rating: 4.7,
    jobsDone: 9,
    level: "Senior",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Contract",
    bio: "7 years building Flutter and React Native solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 7,
    languages: ["English", "Swahili"],
    responseTime: "≈ 2 hrs",
    about:
      "7 years building Flutter and React Native solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 7 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Fix and improve",
        description: "Bug fixes or a small feature, with tests and a short code review",
        days: 3,
        price: 360,
      },
      {
        title: "Feature build",
        description: "One full feature from spec to deployment, reviewed and documented",
        days: 12,
        price: 1800,
      },
      {
        title: "MVP build",
        description: "A first working version of your product, deployed with CI and handover",
        days: 35,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Booking platform for short stays",
        client: "Lumen Health",
        tags: ["Flutter", "React Native"],
      },
      {
        title: "Payments wallet for a fintech",
        client: "Brightpath",
        tags: ["React Native", "Swift"],
      },
      {
        title: "Internal admin tool for operations",
        client: "Sendwave Labs",
        tags: ["Swift"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Mobile Engineer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Mobile Engineer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t11",
    name: "Youssef Kariuki",
    role: "Senior Product Manager",
    image: "",
    city: "Accra",
    country: "Ghana",
    category: "Product & Design",
    skills: ["Discovery", "Roadmaps", "B2B SaaS"],
    rate: 35,
    rating: 4.8,
    jobsDone: 35,
    level: "Senior",
    availability: "Part time only",
    verified: true,
    workType: "Freelance",
    bio: "10 years building Discovery and Roadmaps solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 10,
    languages: ["English"],
    responseTime: "≈ 1 hr",
    about:
      "10 years building Discovery and Roadmaps solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 10 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "UX review",
        description: "A heuristic review of one flow with annotated fixes, ranked by impact",
        days: 3,
        price: 280,
      },
      {
        title: "Flow redesign",
        description: "Research-backed redesign of one key flow, with a clickable prototype",
        days: 10,
        price: 1400,
      },
      {
        title: "Product design",
        description: "Full app design with a component library and developer handover",
        days: 28,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Onboarding redesign for a payments app",
        client: "Payline Africa",
        tags: ["Discovery", "Roadmaps"],
      },
      {
        title: "Patient booking flow for a clinic group",
        client: "StayEasy",
        tags: ["Roadmaps", "B2B SaaS"],
      },
      {
        title: "Design system for a SaaS dashboard",
        client: "Moniq Retail",
        tags: ["B2B SaaS"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Head of Product",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Product Manager",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior Product Manager",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t12",
    name: "Chidi Nwosu",
    role: "Mid Product Designer",
    image: "",
    city: "Cape Town",
    country: "South Africa",
    category: "Product & Design",
    skills: ["Figma", "Prototyping", "Design systems"],
    rate: 45,
    rating: 4.6,
    jobsDone: 18,
    level: "Mid",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Freelance",
    bio: "4 years building Figma and Prototyping solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 4,
    languages: ["English", "Zulu"],
    responseTime: "≈ 2 hrs",
    about:
      "4 years building Figma and Prototyping solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "UX review",
        description: "A heuristic review of one flow with annotated fixes, ranked by impact",
        days: 3,
        price: 360,
      },
      {
        title: "Flow redesign",
        description: "Research-backed redesign of one key flow, with a clickable prototype",
        days: 10,
        price: 1800,
      },
      {
        title: "Product design",
        description: "Full app design with a component library and developer handover",
        days: 28,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Onboarding redesign for a payments app",
        client: "Lumen Health",
        tags: ["Figma", "Prototyping"],
      },
      {
        title: "Patient booking flow for a clinic group",
        client: "Brightpath",
        tags: ["Prototyping", "Design systems"],
      },
      {
        title: "Design system for a SaaS dashboard",
        client: "Sendwave Labs",
        tags: ["Design systems"],
      },
    ],
    reviews: [
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "CTO",
        company: "Payline Africa",
        score: 5,
      },
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid Product Designer",
        company: "Moniq Retail",
        years: "2023 – now",
      },
      {
        title: "Junior Product Designer",
        company: "CarePoint",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t13",
    name: "Wanjiru Adeyemi",
    role: "Senior UX Researcher",
    image: "",
    city: "Kigali",
    country: "Rwanda",
    category: "Product & Design",
    skills: ["Interviews", "Usability", "Surveys"],
    rate: 30,
    rating: 4.7,
    jobsDone: 29,
    level: "Senior",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Contract",
    bio: "8 years building Interviews and Usability solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 8,
    languages: ["English", "French"],
    responseTime: "≈ 2 hrs",
    about:
      "8 years building Interviews and Usability solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 8 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "UX review",
        description: "A heuristic review of one flow with annotated fixes, ranked by impact",
        days: 3,
        price: 240,
      },
      {
        title: "Flow redesign",
        description: "Research-backed redesign of one key flow, with a clickable prototype",
        days: 10,
        price: 1200,
      },
      {
        title: "Product design",
        description: "Full app design with a component library and developer handover",
        days: 28,
        price: 3600,
      },
    ],
    portfolio: [
      {
        title: "Onboarding redesign for a payments app",
        client: "Sendwave Labs",
        tags: ["Interviews", "Usability"],
      },
      {
        title: "Patient booking flow for a clinic group",
        client: "Payline Africa",
        tags: ["Usability", "Surveys"],
      },
      {
        title: "Design system for a SaaS dashboard",
        client: "StayEasy",
        tags: ["Surveys"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Founder",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior UX Researcher",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior UX Researcher",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t14",
    name: "Ibrahim Hassan",
    role: "Mid Growth Marketer",
    image: "",
    city: "Cairo",
    country: "Egypt",
    category: "Sales & Growth",
    skills: ["Paid ads", "SEO", "Lifecycle"],
    rate: 55,
    rating: 4.7,
    jobsDone: 14,
    level: "Mid",
    availability: "Available now",
    verified: true,
    workType: "Full-time",
    bio: "3 years building Paid ads and SEO solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 3,
    languages: ["English", "Arabic"],
    responseTime: "≈ 30 min",
    about:
      "3 years building Paid ads and SEO solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 3 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Channel audit",
        description: "Review of your current channels with a 30-day action plan",
        days: 3,
        price: 440,
      },
      {
        title: "Campaign launch",
        description: "One campaign planned, built and run for two weeks, with reporting",
        days: 14,
        price: 2200,
      },
      {
        title: "Monthly growth",
        description: "Ongoing campaigns, weekly reports and a monthly strategy call",
        days: 30,
        price: 6600,
      },
    ],
    portfolio: [
      {
        title: "Paid social launch for a D2C brand",
        client: "Payline Africa",
        tags: ["Paid ads", "SEO"],
      },
      {
        title: "Outbound programme for a B2B SaaS",
        client: "StayEasy",
        tags: ["SEO", "Lifecycle"],
      },
      {
        title: "SEO content plan for an edtech",
        client: "Moniq Retail",
        tags: ["Lifecycle"],
      },
    ],
    reviews: [
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Founder",
        company: "CarePoint",
        score: 5,
      },
      {
        quote:
          "Asked the right questions early, which saved us weeks. Delivery was well documented and easy to hand over.",
        author: "Operations Lead",
        company: "Kora Logistics",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid Growth Marketer",
        company: "Lumen Health",
        years: "2023 – now",
      },
      {
        title: "Junior Growth Marketer",
        company: "Brightpath",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t15",
    name: "Lerato Molefe",
    role: "Senior Sales Lead",
    image: "",
    city: "Abuja",
    country: "Nigeria",
    category: "Sales & Growth",
    skills: ["B2B", "Partnerships", "CRM"],
    rate: 35,
    rating: 4.8,
    jobsDone: 30,
    level: "Senior",
    availability: "Part time only",
    verified: true,
    workType: "Contract",
    bio: "8 years building B2B and Partnerships solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 8,
    languages: ["English"],
    responseTime: "≈ 1 hr",
    about:
      "8 years building B2B and Partnerships solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 8 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Channel audit",
        description: "Review of your current channels with a 30-day action plan",
        days: 3,
        price: 280,
      },
      {
        title: "Campaign launch",
        description: "One campaign planned, built and run for two weeks, with reporting",
        days: 14,
        price: 1400,
      },
      {
        title: "Monthly growth",
        description: "Ongoing campaigns, weekly reports and a monthly strategy call",
        days: 30,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Paid social launch for a D2C brand",
        client: "Moniq Retail",
        tags: ["B2B", "Partnerships"],
      },
      {
        title: "Outbound programme for a B2B SaaS",
        client: "CarePoint",
        tags: ["Partnerships", "CRM"],
      },
      {
        title: "SEO content plan for an edtech",
        client: "Kora Logistics",
        tags: ["CRM"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Head of Product",
        company: "Lumen Health",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Brightpath",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Sales Lead",
        company: "Sendwave Labs",
        years: "2023 – now",
      },
      {
        title: "Junior Sales Lead",
        company: "Payline Africa",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t16",
    name: "Emeka Bello",
    role: "Senior Technical Writer",
    image: "",
    city: "Johannesburg",
    country: "South Africa",
    category: "Other",
    skills: ["Docs", "API guides", "Markdown"],
    rate: 45,
    rating: 4.6,
    jobsDone: 13,
    level: "Senior",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Freelance",
    bio: "10 years building Docs and API guides solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 10,
    languages: ["English", "Zulu"],
    responseTime: "≈ 30 min",
    about:
      "10 years building Docs and API guides solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 10 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Starter task",
        description: "A defined task delivered with notes, so you can see the quality first",
        days: 2,
        price: 360,
      },
      {
        title: "Standard scope",
        description: "A larger piece of work with two rounds of changes included",
        days: 7,
        price: 1800,
      },
      {
        title: "Monthly support",
        description: "Ongoing help each week with a shared tracker and weekly check-ins",
        days: 30,
        price: 5400,
      },
    ],
    portfolio: [
      {
        title: "Inbox and calendar system for a founder",
        client: "Brightpath",
        tags: ["Docs", "API guides"],
      },
      {
        title: "Help centre articles for a SaaS",
        client: "Sendwave Labs",
        tags: ["API guides", "Markdown"],
      },
      {
        title: "Weekly operations tracker for an agency",
        client: "Payline Africa",
        tags: ["Markdown"],
      },
    ],
    reviews: [
      {
        quote:
          "Very reliable. Weekly updates without us asking, and the quality was better than we expected for the budget.",
        author: "Founder",
        company: "StayEasy",
        score: 5,
      },
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "Operations Lead",
        company: "Moniq Retail",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Senior Technical Writer",
        company: "CarePoint",
        years: "2023 – now",
      },
      {
        title: "Junior Technical Writer",
        company: "Kora Logistics",
        years: "2020 – 2023",
      },
    ],
  },
  {
    id: "t17",
    name: "Nadia Mahmoud",
    role: "Mid Cybersecurity Analyst",
    image: "",
    city: "Remote",
    country: "",
    category: "Other",
    skills: ["SOC", "Pen testing", "ISO 27001"],
    rate: 35,
    rating: 4.9,
    jobsDone: 11,
    level: "Mid",
    availability: "Available in 2 weeks",
    verified: true,
    workType: "Full-time",
    bio: "4 years building SOC and Pen testing solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end.",
    years: 4,
    languages: ["English"],
    responseTime: "≈ 2 hrs",
    about:
      "4 years building SOC and Pen testing solutions for startups and enterprises. Comfortable working async across time zones and owning work end to end. 4 years of experience across startups and larger teams. Works best on clear goals with weekly check-ins, and documents everything so your team can carry it forward.",
    packages: [
      {
        title: "Starter task",
        description: "A defined task delivered with notes, so you can see the quality first",
        days: 2,
        price: 280,
      },
      {
        title: "Standard scope",
        description: "A larger piece of work with two rounds of changes included",
        days: 7,
        price: 1400,
      },
      {
        title: "Monthly support",
        description: "Ongoing help each week with a shared tracker and weekly check-ins",
        days: 30,
        price: 4200,
      },
    ],
    portfolio: [
      {
        title: "Inbox and calendar system for a founder",
        client: "Sendwave Labs",
        tags: ["SOC", "Pen testing"],
      },
      {
        title: "Help centre articles for a SaaS",
        client: "Payline Africa",
        tags: ["Pen testing", "ISO 27001"],
      },
      {
        title: "Weekly operations tracker for an agency",
        client: "StayEasy",
        tags: ["ISO 27001"],
      },
    ],
    reviews: [
      {
        quote:
          "Understood our users quickly and pushed back where it mattered. Would hire again for the next phase.",
        author: "CTO",
        company: "Moniq Retail",
        score: 5,
      },
      {
        quote:
          "Clear communication from day one and the work landed on time. We extended the contract after the first milestone.",
        author: "Founder",
        company: "CarePoint",
        score: 4.8,
      },
    ],
    history: [
      {
        title: "Mid Cybersecurity Analyst",
        company: "Kora Logistics",
        years: "2023 – now",
      },
      {
        title: "Junior Cybersecurity Analyst",
        company: "Lumen Health",
        years: "2020 – 2023",
      },
    ],
  },
];
