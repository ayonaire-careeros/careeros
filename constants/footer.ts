import type { IconName } from "./icons";
import type { NavLink } from "./navigation";

export const footerCta = {
  heading: "Whatever you’re building, there’s a place to start.",
  buttons: [
    {
      variant: "y",
      label: "Start Hiring",
      href: "/talent-search",
    },
    {
      variant: "ghost",
      label: "Find Opportunities",
      href: "/jobs",
    },
  ],
} as { heading: string; buttons: { variant: "y" | "ghost"; label: string; href: string }[] };
export const footerAbout = {
  heading: "Connecting professionals with opportunities and businesses with talent.",
  contact: [
    {
      icon: "icon9",
      label: "hello@cavaliersos.com",
      href: "mailto:hello@cavaliersos.com",
    },
    {
      icon: "icon10",
      label: "+234 800 000 0000",
      href: "tel:+2348000000000",
    },
    {
      icon: "icon11",
      label: "Lagos, Nigeria",
    },
  ] as { icon: IconName; label: string; href?: string }[],
};
export const footerWhat = {
  label: "WHAT CAVALIERS OS IS",
  body: "Cavaliers OS is a career, talent and workforce technology company building the connection between talent and opportunity. It helps organisations and professionals in Africa and global markets attract, hire, employ, manage and develop talent through job advertising, specialist recruitment, a freelancer marketplace, Employer of Record, HR software, AI career agents and human career services.",
  facts: [
    {
      key: "What we are",
      value: "A career, talent and workforce technology company.",
      links: [],
    },
    {
      key: "Who we serve",
      value: "Organisations that need talent, and professionals building their careers.",
      links: [],
    },
    {
      key: "Where",
      value: "Africa and global markets.",
      links: [],
    },
    {
      key: "What we do",
      value: "Help people and organisations attract, hire, employ, manage and grow talent.",
      links: [],
    },
    {
      key: "Products",
      value:
        "Job Advertising · Talent Search · Specialist AI Talent · Freelancer Marketplace · Employer of Record (EOR) · Outsourcing · Workforce Management · AI Career Agents · Internships · Industry-Ready Projects",
      links: [
        {
          label: "Job Advertising",
          href: "/attract-jobs",
        },
        {
          label: "Talent Search",
          href: "/talent-search",
        },
        {
          label: "Specialist AI Talent",
          href: "/specialist-ai",
        },
        {
          label: "Freelancer Marketplace",
          href: "/hire-marketplace",
        },
        {
          label: "Employer of Record (EOR)",
          href: "/eor",
        },
        {
          label: "Outsourcing",
          href: "/outsourcing",
        },
        {
          label: "Workforce Management",
          href: "/hr",
        },
        {
          label: "AI Career Agents",
          href: "/ai-agents",
        },
        {
          label: "Internships",
          href: "/internships",
        },
        {
          label: "Industry-Ready Projects",
          href: "/projects",
        },
      ],
    },
  ] as { key: string; value: string; links: NavLink[] }[],
};
export const footerBrand =
  "One connected platform for hiring, careers and workforce management, built for Africa and the global teams that hire from it.";
export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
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
        label: "How We Work",
        href: "/how-it-works",
      },
      {
        label: "Our Mission",
        href: "/mission",
      },
      {
        label: "Why Join Cavaliers OS",
        href: "/why-join",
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
  {
    title: "Solutions",
    links: [
      {
        label: "Attract",
        href: "/attract",
      },
      {
        label: "Discover",
        href: "/jobs",
      },
      {
        label: "Hire",
        href: "/hire",
      },
      {
        label: "Employ",
        href: "/eor",
      },
      {
        label: "Manage",
        href: "/hr",
      },
      {
        label: "Build",
        href: "/ai-agents",
      },
    ],
  },
  {
    title: "For Employers",
    links: [
      {
        label: "Attract",
        href: "/attract",
      },
      {
        label: "Post a Job",
        href: "/post-job",
      },
      {
        label: "Talent Search & Recruitment",
        href: "/talent-search",
      },
      {
        label: "AI Talent Recruitment",
        href: "/specialist-ai",
      },
      {
        label: "Data Talent Recruitment",
        href: "/specialist-data",
      },
      {
        label: "Engineering Talent Recruitment",
        href: "/specialist-engineering",
      },
      {
        label: "Product Talent Recruitment",
        href: "/specialist-product",
      },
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
        label: "Cavaliers OS AI",
        href: "/cavaliers-ai",
      },
    ],
  },
  {
    title: "Marketplace",
    links: [
      {
        label: "Freelancing Platform",
        href: "/marketplace",
      },
      {
        label: "Browse Marketplace",
        href: "/browse-talent",
      },
      {
        label: "Find Talent",
        href: "/find-talent",
      },
      {
        label: "Managed Embedded Teams",
        href: "/embedded-teams",
      },
      {
        label: "For Companies",
        href: "/for-companies",
      },
      {
        label: "For Agencies",
        href: "/for-agencies",
      },
      {
        label: "For Startups",
        href: "/for-startups",
      },
      {
        label: "Get Verified as an Expert",
        href: "/verification",
      },
      {
        label: "Top Professionals",
        href: "/pro-top",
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
        label: "Job Assistant & Job Search OS",
        href: "/job-search-os",
      },
      {
        label: "AI Career Support Agents",
        href: "/ai-agents",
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
        label: "Job Readiness & Career Transition Training",
        href: "/training",
      },
      {
        label: "Internship Marketplace",
        href: "/internships",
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
    title: "Job Board",
    links: [
      {
        label: "Find Jobs",
        href: "/jobs",
      },
      {
        label: "Explore Companies",
        href: "/companies",
      },
      {
        label: "Jobs for Companies",
        href: "/jobs-for-companies",
      },
      {
        label: "Post a Job",
        href: "/post-job",
      },
      {
        label: "Job Promotion",
        href: "/job-promotion",
      },
    ],
  },
  {
    title: "Workforce (WORK)",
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
        label: "Onboarding & Offboarding",
        href: "/hr-onboarding",
      },
      {
        label: "Time, Attendance & Leave",
        href: "/hr-time",
      },
      {
        label: "Employee Self-Service & HR Workspaces",
        href: "/hr-self-service",
      },
      {
        label: "Project & Task Management",
        href: "/hr-projects",
      },
      {
        label: "Performance & Goals Management",
        href: "/hr-performance",
      },
      {
        label: "Payroll & Compensation",
        href: "/hr-payroll",
      },
      {
        label: "Global Payroll & Compliance",
        href: "/hr-compliance",
      },
      {
        label: "Workforce Management Pricing",
        href: "/hr-pricing",
      },
      {
        label: "About Cavaliers OS WORK",
        href: "/hr-about",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Pricing",
        href: "/pricing",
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
        label: "Roles We Source For",
        href: "/roles",
      },
      {
        label: "AI Work",
        href: "/ai-work",
      },
      {
        label: "Terms & Conditions",
        href: "/terms",
      },
      {
        label: "Privacy Policy",
        href: "/privacy",
      },
    ],
  },
];
export const footerBottom = {
  copyright: "© 2026 Cavaliers OS. All rights reserved.",
  legal: [
    {
      label: "Privacy Policy",
      href: "/privacy",
    },
    {
      label: "Terms & Conditions",
      href: "/terms",
    },
    {
      label: "Support",
      href: "/contact",
    },
  ] as NavLink[],
};

// The Home page footer differs: no call to action, its own statement, a motto for the legal links
export const footerHome = {
  statement: "Helping people build careers and businesses build teams",
  text: "A career, talent and workforce technology company connecting professionals with opportunities and helping organisations attract, hire, employ and manage people.",
  motto:
    "Build Careers · Discover Opportunities · Attract Talent · Hire People · Employ Globally · Manage Workforces",
  columns: footerColumns.map((col) => ({
    ...col,
    links: col.links.filter((l) => l.label !== "How We Work"),
  })),
};

// The design words the footer a little differently on these two pages
export const footerAltPages = ["/ai-pricing", "/freelancer"];

const altLabels: Record<string, string> = {
  "Find Jobs": "Job Board",
  "Jobs for Companies": "Job Board for Companies",
  "Job Promotion": "Targeted Job Promotion",
};

export const footerAlt = {
  columns: footerColumns.map((col) => ({
    ...col,
    links: col.links
      .filter((l) => l.label !== "How We Work")
      .map((l) => ({ ...l, label: altLabels[l.label] ?? l.label })),
  })),
  facts: footerWhat.facts.map((f) =>
    f.key === "Products"
      ? {
          ...f,
          value: f.value.replace("Workforce Management", "HR & Workforce Platform"),
          links: f.links.map((l) =>
            l.href === "/hr" ? { ...l, label: "HR & Workforce Platform" } : l,
          ),
        }
      : f,
  ),
};
