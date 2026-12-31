import type { IconName } from "./icons";

export interface NavLink {
  label: string;
  href: string;
}
export interface MegaColumn {
  icon: IconName;
  title: string;
  // Some column titles are themselves links
  href?: string;
  description: string;
  links: NavLink[];
}
export interface MegaItem {
  icon: IconName;
  title: string;
  description?: string;
  href: string;
}
export interface MegaGroup {
  icon: IconName;
  title: string;
  links: NavLink[];
}
export interface MegaPromo {
  image: string;
  eyebrow: string;
  title: string;
  cta: NavLink;
}
export type NavEntry =
  { label: string; menu: "sol" | "emp" | "pro" | "res" } | { label: string; href: string };

export const navEntries: NavEntry[] = [
  {
    label: "Solutions",
    menu: "sol",
  },
  {
    label: "For Employers",
    menu: "emp",
  },
  {
    label: "For Professionals",
    menu: "pro",
  },
  {
    label: "Talent Network",
    href: "/marketplace",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Resources",
    menu: "res",
  },
];
export const loginLink: NavLink = {
  label: "Log in",
  href: "/login",
};
export const getStartedLink: NavLink = {
  label: "Get Started",
  href: "/get-started",
};

export const solutionsMenu = {
  columns: [
    {
      icon: "icon0",
      title: "Attract",
      href: "/attract",
      description: "Job advertising & talent attraction",
      links: [
        {
          label: "Job Advertising & Talent Platform",
          href: "/attract-jobs",
        },
        {
          label: "Targeted Job Promotion",
          href: "/job-promotion",
        },
        {
          label: "Qualified Applicant Attraction",
          href: "/qualified-applicants",
        },
        {
          label: "Talent Pipeline Development",
          href: "/talent-pipeline",
        },
      ],
    },
    {
      icon: "icon1",
      title: "Discover",
      description: "Jobs, internships & opportunities",
      links: [
        {
          label: "Job Board",
          href: "/jobs",
        },
        {
          label: "Job Assistant & Job Search OS",
          href: "/job-search-os",
        },
        {
          label: "Internship Marketplace",
          href: "/internships",
        },
        {
          label: "Browse Freelance Jobs",
          href: "/freelance-jobs",
        },
      ],
    },
    {
      icon: "icon2",
      title: "Hire",
      description: "Recruitment & specialist talent",
      links: [
        {
          label: "Talent Search & Recruitment",
          href: "/talent-search",
        },
        {
          label: "AI Talent Recruitment",
          href: "/specialist-ai",
        },
        {
          label: "Talent & Freelancer Marketplace",
          href: "/hire-marketplace",
        },
        {
          label: "Managed Embedded Teams",
          href: "/embedded-teams",
        },
      ],
    },
    {
      icon: "icon3",
      title: "Employ",
      description: "Global workforce & outsourcing",
      links: [
        {
          label: "Employer of Record & Outsourcing",
          href: "/eor",
        },
        {
          label: "Workforce Outsourcing",
          href: "/outsourcing",
        },
        {
          label: "Business Process Outsourcing",
          href: "/bpo",
        },
        {
          label: "Global Payroll & Compliance",
          href: "/hr-compliance",
        },
      ],
    },
    {
      icon: "icon4",
      title: "Manage",
      description: "HR, payroll & people operations",
      links: [
        {
          label: "Workforce Management",
          href: "/hr",
        },
        {
          label: "HRIS & Employee Management",
          href: "/hr-employee",
        },
        {
          label: "Time, Attendance & Leave",
          href: "/hr-time",
        },
        {
          label: "Payroll & Compensation",
          href: "/hr-payroll",
        },
        {
          label: "Project & Task Management",
          href: "/hr-projects",
        },
        {
          label: "Performance & Goals Management",
          href: "/hr-performance",
        },
      ],
    },
    {
      icon: "icon5",
      title: "Build",
      description: "Career development & growth",
      links: [
        {
          label: "AI Career Support Agents",
          href: "/ai-agents",
        },
        {
          label: "Career Coaching",
          href: "/career-coaching",
        },
        {
          label: "Job Readiness & Career Transition Training",
          href: "/training",
        },
        {
          label: "Industry-Ready Projects",
          href: "/projects",
        },
      ],
    },
  ] as MegaColumn[],
  footer: {
    text: "Not sure where to start?",
    sub: "Tell us the problem and we’ll map the right solution.",
    cta: {
      label: "Schedule a call",
      href: "/contact",
    },
  } as { text: string; sub: string; cta: NavLink },
};
export const employersMenu = {
  items: [
    {
      icon: "icon0",
      title: "Post a Job",
      description: "Advertise vacancies to qualified professionals.",
      href: "/post-job",
    },
    {
      icon: "icon1",
      title: "Find Talent",
      description: "Search vetted profiles and request shortlists.",
      href: "/find-talent",
    },
    {
      icon: "icon2",
      title: "AI Talent Recruitment",
      description: "AI, ML and research talent, sourced by specialists.",
      href: "/specialist-ai",
    },
    {
      icon: "icon2",
      title: "Roles We Source For",
      description: "AI, data, engineering, product and growth roles.",
      href: "/roles",
    },
    {
      icon: "icon5",
      title: "Talent & Freelancer Marketplace",
      description: "Freelancers and contractors for any project.",
      href: "/hire-marketplace",
    },
    {
      icon: "icon2",
      title: "Managed Embedded Teams",
      description: "A full technical team, built around you.",
      href: "/embedded-teams",
    },
    {
      icon: "icon3",
      title: "Employer of Record & Outsourcing",
      description: "Hire across borders without a local entity.",
      href: "/eor",
    },
    {
      icon: "icon4",
      title: "Workforce Management",
      description: "Records, payroll, leave, performance, projects.",
      href: "/hr",
    },
  ] as MegaItem[],
  promo: {
    image: "/assets/images/photos/process.jpg",
    eyebrow: "HIRE FASTER",
    title: "Share a brief. Get a vetted shortlist.",
    cta: {
      label: "Start Hiring",
      href: "/talent-search",
    },
  } as MegaPromo,
};
export const professionalsMenu = {
  groups: [
    {
      icon: "icon1",
      title: "Find work",
      links: [
        {
          label: "Job Board",
          href: "/jobs",
        },
        {
          label: "Browse Freelance Jobs",
          href: "/freelance-jobs",
        },
        {
          label: "Internship Marketplace",
          href: "/internships",
        },
        {
          label: "Explore Companies",
          href: "/companies",
        },
        {
          label: "Join as Talent",
          href: "/join-as-talent",
        },
        {
          label: "Get Verified as an Expert",
          href: "/verification",
        },
      ],
    },
    {
      icon: "icon6",
      title: "AI career tools",
      links: [
        {
          label: "Job Assistant & Job Search OS",
          href: "/job-search-os",
        },
        {
          label: "AI Career Support Agents",
          href: "/ai-agents",
        },
        {
          label: "Resume & Job Application AI",
          href: "/ai-resume",
        },
        {
          label: "LinkedIn & Branding AI",
          href: "/ai-linkedin",
        },
        {
          label: "AI Interview Support",
          href: "/ai-interview",
        },
        {
          label: "Portfolio & Career Development AI",
          href: "/ai-portfolio",
        },
        {
          label: "Freelancer AI Agents",
          href: "/ai-freelancer",
        },
        {
          label: "Career Readiness & Planning AI",
          href: "/ai-career-planning",
        },
        {
          label: "AI Career Agents Pricing",
          href: "/ai-pricing",
        },
      ],
    },
    {
      icon: "icon7",
      title: "Talent management",
      links: [
        {
          label: "Career Review Services",
          href: "/career-review",
        },
        {
          label: "Career Coaching",
          href: "/career-coaching",
        },
        {
          label: "Career Consultation Services",
          href: "/career-consultation",
        },
        {
          label: "CV Writing",
          href: "/cv-writing",
        },
        {
          label: "LinkedIn Ghostwriting",
          href: "/linkedin-ghostwriting",
        },
        {
          label: "Career Optimisation & Writing",
          href: "/career-writing",
        },
        {
          label: "Interview Services",
          href: "/interview-services",
        },
      ],
    },
    {
      icon: "icon8",
      title: "Grow your career",
      links: [
        {
          label: "Job Readiness & Career Transition Training",
          href: "/training",
        },
        {
          label: "Industry-Ready Projects",
          href: "/projects",
        },
        {
          label: "For Freelancers",
          href: "/for-freelancers",
        },
      ],
    },
  ] as MegaGroup[],
  promo: {
    image: "/assets/images/people/p3.jpg",
    eyebrow: "GET JOB-READY",
    title: "Show employers what you can do.",
    cta: {
      label: "Build My Career",
      href: "/ai-agents",
    },
  } as MegaPromo,
};
export const resourcesMenu = {
  items: [
    {
      icon: "icon12",
      title: "About Us",
      href: "/about",
    },
    {
      icon: "icon13",
      title: "What Is Cavaliers OS?",
      href: "/what-is-cavaliers-os",
    },
    {
      icon: "icon7",
      title: "Why Join Cavaliers OS",
      href: "/why-join",
    },
    {
      icon: "icon14",
      title: "Our Mission",
      href: "/mission",
    },
    {
      icon: "icon15",
      title: "Case Studies",
      href: "/case-studies",
    },
    {
      icon: "icon13",
      title: "Frequently Asked Questions",
      href: "/faq",
    },
    {
      icon: "icon16",
      title: "Careers",
      href: "/careers",
    },
    {
      icon: "icon17",
      title: "Contact Us",
      href: "/contact",
    },
  ] as MegaItem[],
};

// Mobile drawer: accordion sections followed by plain links
export const drawerSections: { title: string; links: NavLink[] }[] = [
  {
    title: "Attract",
    links: [
      {
        label: "Job Advertising & Talent Platform",
        href: "/attract-jobs",
      },
      {
        label: "Targeted Job Promotion",
        href: "/job-promotion",
      },
      {
        label: "Qualified Applicant Attraction",
        href: "/qualified-applicants",
      },
      {
        label: "Talent Pipeline Development",
        href: "/talent-pipeline",
      },
    ],
  },
  {
    title: "Discover",
    links: [
      {
        label: "Job Board",
        href: "/jobs",
      },
      {
        label: "Job Assistant & Job Search OS",
        href: "/job-search-os",
      },
      {
        label: "Internship Marketplace",
        href: "/internships",
      },
      {
        label: "Browse Freelance Jobs",
        href: "/freelance-jobs",
      },
    ],
  },
  {
    title: "Hire",
    links: [
      {
        label: "Talent Search & Recruitment",
        href: "/talent-search",
      },
      {
        label: "AI Talent Recruitment",
        href: "/specialist-ai",
      },
      {
        label: "Talent & Freelancer Marketplace",
        href: "/hire-marketplace",
      },
      {
        label: "Managed Embedded Teams",
        href: "/embedded-teams",
      },
    ],
  },
  {
    title: "Employ",
    links: [
      {
        label: "Employer of Record & Outsourcing",
        href: "/eor",
      },
      {
        label: "Workforce Outsourcing",
        href: "/outsourcing",
      },
      {
        label: "Business Process Outsourcing",
        href: "/bpo",
      },
      {
        label: "Global Payroll & Compliance",
        href: "/hr-compliance",
      },
    ],
  },
  {
    title: "Manage",
    links: [
      {
        label: "Workforce Management",
        href: "/hr",
      },
      {
        label: "HRIS & Employee Management",
        href: "/hr-employee",
      },
      {
        label: "Payroll & Compensation",
        href: "/hr-payroll",
      },
      {
        label: "Performance & Goals Management",
        href: "/hr-performance",
      },
    ],
  },
  {
    title: "Build",
    links: [
      {
        label: "AI Career Support Agents",
        href: "/ai-agents",
      },
      {
        label: "Career Coaching",
        href: "/career-coaching",
      },
      {
        label: "Job Readiness & Career Transition Training",
        href: "/training",
      },
      {
        label: "Industry-Ready Projects",
        href: "/projects",
      },
    ],
  },
  {
    title: "For Employers",
    links: [
      {
        label: "Post a Job",
        href: "/post-job",
      },
      {
        label: "Find Talent",
        href: "/find-talent",
      },
      {
        label: "AI Talent Recruitment",
        href: "/specialist-ai",
      },
      {
        label: "Roles We Source For",
        href: "/roles",
      },
      {
        label: "Talent & Freelancer Marketplace",
        href: "/hire-marketplace",
      },
      {
        label: "Managed Embedded Teams",
        href: "/embedded-teams",
      },
      {
        label: "Employer of Record & Outsourcing",
        href: "/eor",
      },
      {
        label: "Workforce Management",
        href: "/hr",
      },
    ],
  },
  {
    title: "For Professionals",
    links: [
      {
        label: "Job Board",
        href: "/jobs",
      },
      {
        label: "Browse Freelance Jobs",
        href: "/freelance-jobs",
      },
      {
        label: "Internship Marketplace",
        href: "/internships",
      },
      {
        label: "Explore Companies",
        href: "/companies",
      },
      {
        label: "Join as Talent",
        href: "/join-as-talent",
      },
      {
        label: "Get Verified as an Expert",
        href: "/verification",
      },
      {
        label: "Job Assistant & Job Search OS",
        href: "/job-search-os",
      },
      {
        label: "AI Career Support Agents",
        href: "/ai-agents",
      },
      {
        label: "Resume & Job Application AI",
        href: "/ai-resume",
      },
      {
        label: "LinkedIn & Branding AI",
        href: "/ai-linkedin",
      },
      {
        label: "AI Interview Support",
        href: "/ai-interview",
      },
      {
        label: "Portfolio & Career Development AI",
        href: "/ai-portfolio",
      },
      {
        label: "Freelancer AI Agents",
        href: "/ai-freelancer",
      },
      {
        label: "Career Readiness & Planning AI",
        href: "/ai-career-planning",
      },
      {
        label: "AI Career Agents Pricing",
        href: "/ai-pricing",
      },
      {
        label: "Career Review Services",
        href: "/career-review",
      },
      {
        label: "Career Coaching",
        href: "/career-coaching",
      },
      {
        label: "Career Consultation Services",
        href: "/career-consultation",
      },
      {
        label: "CV Writing",
        href: "/cv-writing",
      },
      {
        label: "LinkedIn Ghostwriting",
        href: "/linkedin-ghostwriting",
      },
      {
        label: "Career Optimisation & Writing",
        href: "/career-writing",
      },
      {
        label: "Interview Services",
        href: "/interview-services",
      },
      {
        label: "Job Readiness & Career Transition Training",
        href: "/training",
      },
      {
        label: "Industry-Ready Projects",
        href: "/projects",
      },
      {
        label: "For Freelancers",
        href: "/for-freelancers",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "About Us",
        href: "/about",
      },
      {
        label: "What Is Cavaliers OS?",
        href: "/what-is-cavaliers-os",
      },
      {
        label: "Why Join Cavaliers OS",
        href: "/why-join",
      },
      {
        label: "Our Mission",
        href: "/mission",
      },
      {
        label: "Case Studies",
        href: "/case-studies",
      },
      {
        label: "Frequently Asked Questions",
        href: "/faq",
      },
      {
        label: "Careers",
        href: "/careers",
      },
      {
        label: "Contact Us",
        href: "/contact",
      },
    ],
  },
];
export const drawerLinks: NavLink[] = [
  {
    label: "Talent Network",
    href: "/marketplace",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Log In",
    href: "/login",
  },
];

// The design's Home page words its menu differently from every other page
const homeColumnLinks: Record<string, [string, string][]> = {
  Discover: [
    ["Find Jobs", "/jobs"],
    ["AI Job Search OS", "/job-search-os"],
    ["Internship Marketplace", "/internships"],
    ["Freelance Opportunities", "/freelance-jobs"],
  ],
  Hire: [
    ["Talent Search & Recruitment", "/talent-search"],
    ["Specialist AI Talent", "/specialist-ai"],
    ["Talent & Freelancer Marketplace", "/hire-marketplace"],
    ["Dedicated Technical Teams", "/embedded-teams"],
  ],
  Employ: [
    ["Employer of Record (EOR)", "/eor"],
    ["Global Payroll & Payments", "/hr-payroll"],
    ["Workforce Outsourcing", "/outsourcing"],
    ["Business Process Outsourcing", "/bpo"],
  ],
  Manage: [
    ["HRIS & Employee Management", "/hr-employee"],
    ["Payroll & Benefits", "/hr-payroll"],
    ["Time, Attendance & Leave", "/hr-time"],
    ["Performance Management", "/hr-performance"],
  ],
  Build: [
    ["AI Career Support Agents", "/ai-agents"],
    ["Human Career Services", "/career-coaching"],
    ["Job Placement & Readiness", "/training"],
    ["Industry-Ready Projects", "/projects"],
  ],
};

export const homeSolutionsMenu: typeof solutionsMenu = {
  columns: solutionsMenu.columns.map((col) => ({
    ...col,
    links: homeColumnLinks[col.title]?.map(([label, href]) => ({ label, href })) ?? col.links,
  })),
  footer: { ...solutionsMenu.footer, sub: "Tell us the problem — we’ll map the right solution." },
};

export const homeEmployersMenu: typeof employersMenu & { heading: string } = {
  heading: "For employers & organisations",
  items: [
    ...employersMenu.items.slice(0, 2),
    {
      icon: "icon2",
      title: "Hire AI & Tech Specialists",
      description: "AI, data, software, cloud and security talent.",
      href: "/specialist-ai",
    },
    {
      icon: "icon5",
      title: "Hire Freelancers",
      description: "Project-based and contract professionals.",
      href: "/hire-marketplace",
    },
    {
      icon: "icon2",
      title: "Request Dedicated Teams",
      description: "A full technical team, built for you.",
      href: "/embedded-teams",
    },
    {
      icon: "icon3",
      title: "Employer of Record",
      description: "Hire across borders without a local entity.",
      href: "/eor",
    },
    {
      icon: "icon3",
      title: "Managed Workforce & Outsourcing",
      description: "We run the people side for you.",
      href: "/outsourcing",
    },
    ...employersMenu.items.slice(-1),
  ],
  promo: { ...employersMenu.promo, title: "Share a brief and get a vetted shortlist" },
};

export const homeProfessionalsMenu: typeof professionalsMenu & { heading: string } = {
  ...professionalsMenu,
  heading: "For professionals & freelancers",
  promo: { ...professionalsMenu.promo, title: "Show employers what you can do" },
};
