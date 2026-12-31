import type { DashboardRecords, Threads, DashboardUser } from "@/types/dashboard";

// Sample records for the dashboards
export const dashboardRecords: DashboardRecords = {
  jobs: [
    {
      id: "j1",
      title: "Product Designer for Fintech Mobile App",
      company: "Payline Africa",
      category: "Product & Design",
      pay: "$2,500 – $4,000",
      type: "Fixed price",
      level: "Intermediate",
      posted: "2 days ago",
      skills: ["Figma", "UI/UX", "Prototyping", "Design Systems"],
      description:
        "Redesign onboarding, wallet and transfers for a consumer payments app. You’ll work with a PM and two engineers.",
      fit: 94,
      proposals: 12,
    },
    {
      id: "j2",
      title: "UX Research for Health Booking Platform",
      company: "CarePoint",
      category: "Product & Design",
      pay: "$30 – $40 / hr",
      type: "Hourly",
      level: "Intermediate",
      posted: "Today",
      skills: ["User Research", "Usability Testing", "Figma"],
      description:
        "Plan and run 10 patient interviews, synthesise findings and propose changes to the booking flow.",
      fit: 88,
      proposals: 6,
    },
    {
      id: "j3",
      title: "Design System Audit & Component Library",
      company: "StayEasy",
      category: "Product & Design",
      pay: "$3,000 – $5,000",
      type: "Fixed price",
      level: "Expert",
      posted: "4 days ago",
      skills: ["Design Systems", "Figma", "Documentation"],
      description:
        "Audit an existing Figma library, remove duplicates and document 40 core components with usage guidance.",
      fit: 81,
      proposals: 9,
    },
    {
      id: "j4",
      title: "Landing Page Redesign for B2B SaaS",
      company: "Nexa Logistics",
      category: "Product & Design",
      pay: "$1,200 – $1,800",
      type: "Fixed price",
      level: "Entry",
      posted: "1 week ago",
      skills: ["Web Design", "Figma", "Copywriting"],
      description:
        "Design a new homepage and two product pages. Copy is ready; we need layout, visuals and a responsive spec.",
      fit: 72,
      proposals: 21,
    },
    {
      id: "j5",
      title: "React Developer for Fintech Dashboard",
      company: "Payline Africa",
      category: "Technology & Software",
      pay: "$2,500 – $4,000",
      type: "Fixed price",
      level: "Intermediate",
      posted: "2 days ago",
      skills: ["React", "TypeScript", "REST APIs"],
      description:
        "Build the customer dashboard for a payments product: transactions, filters, exports and account settings.",
      fit: 41,
      proposals: 18,
    },
    {
      id: "j6",
      title: "Social Media Designer (3 months)",
      company: "Bruzi Foods",
      category: "Marketing & Content",
      pay: "$600 / month",
      type: "Monthly",
      level: "Entry",
      posted: "3 days ago",
      skills: ["Graphic Design", "Canva", "Social Media"],
      description:
        "Create 12 posts and 8 stories a month for a food brand, following an existing brand guide.",
      fit: 58,
      proposals: 30,
    },
  ],
  proposals: [
    {
      job: "Product Designer for Fintech Mobile App",
      company: "Payline Africa",
      bid: "$3,200",
      sent: "1 Dec",
      status: "Interview",
    },
    {
      job: "Design System Audit & Component Library",
      company: "StayEasy",
      bid: "$4,100",
      sent: "29 Nov",
      status: "Shortlisted",
    },
    {
      job: "UX Research for Health Booking Platform",
      company: "CarePoint",
      bid: "$35 / hr",
      sent: "28 Nov",
      status: "Viewed",
    },
    {
      job: "Checkout Flow Redesign",
      company: "Moniq Retail",
      bid: "$1,900",
      sent: "22 Nov",
      status: "Submitted",
    },
    {
      job: "Brand Refresh for Logistics Startup",
      company: "Haulr",
      bid: "$2,400",
      sent: "14 Nov",
      status: "Declined",
    },
  ],
  talent: [
    {
      id: "t1",
      name: "Amina Bello",
      role: "Product Designer",
      image: "/assets/images/people/p1.jpg",
      location: "Abuja, NG",
      rate: 30,
      rating: 4.8,
      skills: ["Figma", "UI/UX", "Prototyping", "Design Systems", "User Research"],
      fit: 94,
      bid: "$3,200",
      cover:
        "I’ve designed onboarding and wallet flows for two African fintechs. I’d start with a one-week audit of your current flows and a usability test with five users.",
      status: "Interview",
    },
    {
      id: "t2",
      name: "Kofi Mensah",
      role: "UI/UX Designer",
      image: "/assets/images/people/p6.jpg",
      location: "Accra, GH",
      rate: 28,
      rating: 4.7,
      skills: ["Figma", "UI/UX", "Prototyping"],
      fit: 86,
      bid: "$2,900",
      cover:
        "Mobile-first designer with 6 years in payments. I can share a case study on reducing transfer drop-off by 18%.",
      status: "Shortlisted",
    },
    {
      id: "t3",
      name: "Lerato Dlamini",
      role: "Product Designer",
      image: "/assets/images/people/t2.jpg",
      location: "Johannesburg, ZA",
      rate: 35,
      rating: 4.9,
      skills: ["Figma", "Design Systems", "Accessibility"],
      fit: 82,
      bid: "$3,800",
      cover:
        "I build design systems that engineering teams actually use. Happy to propose a component plan alongside the redesign.",
      status: "New",
    },
    {
      id: "t4",
      name: "Grace Mensah",
      role: "Visual Designer",
      image: "/assets/images/people/p5.jpg",
      location: "Kumasi, GH",
      rate: 22,
      rating: 4.6,
      skills: ["Figma", "Illustration", "Branding"],
      fit: 67,
      bid: "$2,200",
      cover:
        "Strong visual and illustration background; I’d bring warmth and clarity to the money screens.",
      status: "New",
    },
    {
      id: "t5",
      name: "Chidi Okafor",
      role: "Mobile Developer",
      image: "/assets/images/people/t3.jpg",
      location: "Enugu, NG",
      rate: 32,
      rating: 4.8,
      skills: ["React Native", "Figma", "TypeScript"],
      fit: 54,
      bid: "$3,500",
      cover:
        "Developer with design skills — I can design and build the onboarding screens end to end.",
      status: "New",
    },
  ],
  postedJobs: [
    {
      id: "e1",
      title: "Product Designer for Fintech Mobile App",
      status: "Open",
      proposals: 12,
      shortlisted: 2,
      hired: 0,
      posted: "2 days ago",
      pay: "$2,500 – $4,000 · Fixed",
    },
    {
      id: "e2",
      title: "React Developer for Fintech Dashboard",
      status: "Open",
      proposals: 18,
      shortlisted: 3,
      hired: 0,
      posted: "2 days ago",
      pay: "$2,500 – $4,000 · Fixed",
    },
    {
      id: "e3",
      title: "Data Analyst – Power BI Dashboards",
      status: "Interviewing",
      proposals: 9,
      shortlisted: 2,
      hired: 0,
      posted: "1 week ago",
      pay: "$25 – $35 / hr",
    },
    {
      id: "e4",
      title: "Growth Marketer (3 months)",
      status: "Hired",
      proposals: 24,
      shortlisted: 3,
      hired: 1,
      posted: "3 weeks ago",
      pay: "$900 / month",
    },
  ],
  projects: [
    {
      id: "w1",
      name: "Fintech mobile app redesign",
      company: "Payline Africa",
      image: "/assets/images/people/p2.jpg",
      status: "In progress",
      due: "Milestone 2 due 12 Dec",
      tasks: [
        {
          label: "Audit current onboarding flow",
          done: true,
        },
        {
          label: "Usability test with 5 users",
          done: true,
        },
        {
          label: "Redesign onboarding (6 screens)",
          done: false,
        },
        {
          label: "Redesign wallet (9 screens)",
          done: false,
        },
        {
          label: "Clickable prototype",
          done: false,
        },
        {
          label: "Handover notes for engineering",
          done: false,
        },
      ],
      files: [
        {
          name: "Onboarding audit.pdf",
          size: "2.4 MB",
          date: "6 Dec",
        },
        {
          name: "Usability test findings.pdf",
          size: "1.1 MB",
          date: "6 Dec",
        },
        {
          name: "Wallet wireframes.fig",
          size: "Figma link",
          date: "9 Dec",
        },
      ],
    },
    {
      id: "w2",
      name: "Design system audit",
      company: "StayEasy",
      image: "",
      status: "Starting soon",
      due: "Kick-off call on 10 Dec",
      tasks: [
        {
          label: "Kick-off call",
          done: false,
        },
        {
          label: "Get access to Figma library",
          done: false,
        },
        {
          label: "List duplicate components",
          done: false,
        },
      ],
      files: [
        {
          name: "Brief from StayEasy.pdf",
          size: "640 KB",
          date: "1 Dec",
        },
      ],
    },
    {
      id: "w3",
      name: "Checkout redesign",
      company: "Moniq Retail",
      image: "",
      status: "Completed",
      due: "Completed 24 Nov · ★ 5.0",
      tasks: [
        {
          label: "Checkout audit",
          done: true,
        },
        {
          label: "New checkout flow",
          done: true,
        },
        {
          label: "Prototype and handover",
          done: true,
        },
      ],
      files: [
        {
          name: "Checkout handover.pdf",
          size: "3.8 MB",
          date: "24 Nov",
        },
        {
          name: "Final prototype.fig",
          size: "Figma link",
          date: "24 Nov",
        },
      ],
    },
  ],
};
export const employerThreads: Threads = [
  {
    name: "Amina Bello",
    role: "Product Designer",
    image: "/assets/images/people/p1.jpg",
    unread: 1,
    messages: [
      {
        from: "me",
        text: "Hi Amina, thanks for the proposal. Your wallet case study was very relevant.",
        time: "10:12",
      },
      {
        from: "me",
        text: "Are you free for a 30-minute call on Friday at 2pm WAT?",
        time: "10:13",
      },
      {
        from: "them",
        text: "Thank you! Friday at 2pm works well. I’ll bring a short audit of your current onboarding.",
        time: "10:40",
      },
    ],
  },
  {
    name: "Kwame Owusu",
    role: "Data Analyst",
    image: "/assets/images/people/p6.jpg",
    unread: 0,
    messages: [
      {
        from: "them",
        text: "Milestone 2 is uploaded: the sales dashboard with branch filters. Let me know your feedback.",
        time: "Yesterday",
      },
    ],
  },
  {
    name: "Grace Mensah",
    role: "Growth Marketer",
    image: "/assets/images/people/p5.jpg",
    unread: 0,
    messages: [
      {
        from: "them",
        text: "Weekly report attached. CPC is down 14% after the new creatives.",
        time: "Mon",
      },
    ],
  },
];
export const freelancerThreads: Threads = [
  {
    name: "Tunde Adeyemi",
    role: "Payline Africa",
    image: "/assets/images/people/p2.jpg",
    unread: 2,
    messages: [
      {
        from: "them",
        text: "Hi Amina, thanks for the proposal. Your wallet case study was very relevant.",
        time: "10:12",
      },
      {
        from: "them",
        text: "Are you free for a 30-minute call on Friday at 2pm WAT?",
        time: "10:13",
      },
      {
        from: "me",
        text: "Thank you! Friday at 2pm works well. I’ll bring a short audit of your current onboarding.",
        time: "10:40",
      },
    ],
  },
  {
    name: "Ngozi Uche",
    role: "StayEasy",
    image: "",
    unread: 0,
    messages: [
      {
        from: "them",
        text: "We’ve shortlisted your proposal. Could you share two component documentation examples?",
        time: "Yesterday",
      },
    ],
  },
  {
    name: "Cavaliers OS Support",
    role: "Support",
    image: "",
    unread: 0,
    messages: [
      {
        from: "them",
        text: "Your identity check is complete. Your profile now shows the Vetted badge.",
        time: "Mon",
      },
    ],
  },
];
export const employerUser: DashboardUser = {
  name: "Tunde Adeyemi",
  role: "Head of Product, Payline Africa",
  image: "/assets/images/people/p2.jpg",
  workspace: "Payline Africa",
  workspaceRole: "Organisation Owner",
  initials: "PA",
  otherLabel: "Switch to freelancing",
};
export const freelancerUser: DashboardUser = {
  name: "Amina Bello",
  role: "Product Designer",
  image: "/assets/images/people/p1.jpg",
  workspace: "Personal Workspace",
  workspaceRole: "Freelancer",
  initials: "P",
  otherLabel: "Switch to hiring",
};
