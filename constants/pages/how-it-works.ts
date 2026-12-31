import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "how-it-works",
  template: "employer-solution",
  title: "How We Work",
  description:
    "Advertise jobs, hire skilled professionals, employ internationally and manage your team from one platform.",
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
          label: "How We Work",
        },
      ],
      eyebrow: "HOW CAVALIERS OS WORKS",
      title: "How Cavaliers OS works",
      lead: "Advertise jobs, hire skilled professionals, employ internationally and manage your team from one platform.",
      actions: [
        {
          label: "Get Started",
          href: "/hire",
          variant: "green",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: [
        "Job Advertising",
        "Talent Recruitment",
        "Freelancers",
        "Global Employment",
        "Workforce Management",
      ],
      image: "/assets/images/photos/process.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Your brief",
          value: "Senior Data Engineer",
          sub: "Shared today",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Shortlist",
          value: "5 candidates ready",
          progress: 82,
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
          title: "Attract Talent",
          plan: true,
          sub: "Get the right people applying",
          text: "Advertise vacancies, reach relevant professionals and manage applications.",
          action: {
            label: "Post a Job",
            href: "/post-job",
            variant: "outline",
          },
        },
        {
          title: "Find & Hire Talent",
          plan: true,
          sub: "Build the team you need",
          text: "Find skilled professionals through our talent marketplace or assisted recruitment services.",
          action: {
            label: "Find Talent",
            href: "/find-talent",
            variant: "yellow",
          },
        },
        {
          title: "Hire Freelancers",
          plan: true,
          sub: "Get the skills your next project needs",
          text: "Discover freelancers and contractors for flexible, project-based work.",
          action: {
            label: "Find Freelancers",
            href: "/hire-marketplace",
            variant: "outline",
          },
        },
        {
          title: "Employ Internationally",
          plan: true,
          sub: "Hire beyond borders",
          text: "Access EOR, payroll and employment compliance support in available markets.",
          action: {
            label: "Explore EOR",
            href: "/eor",
            variant: "outline",
          },
        },
        {
          title: "Outsource Work",
          plan: true,
          sub: "Build a team for ongoing work",
          text: "Add specialists, build managed teams or outsource business operations.",
          action: {
            label: "Explore Outsourcing",
            href: "/outsourcing",
            variant: "outline",
          },
        },
        {
          title: "Manage Your Workforce",
          plan: true,
          sub: "Your people and operations in one place",
          text: "Manage employee records, payroll, attendance, performance, projects and tasks.",
          action: {
            label: "Manage My Workforce",
            href: "/hr",
            variant: "outline",
          },
        },
      ],
      eyebrow: "YOUR BUSINESS. YOUR NEEDS.",
      titleWidth: 860,
      title: "Pick the way you want to work with us",
      lead: [
        "From your first hire to managing an entire workforce, choose the solution that fits your business.",
      ],
      align: "center",
    },
    {
      after: [{ label: "Start a Talent Search", href: "/talent-search", variant: "green" }],
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Tell us who you need",
          text: "Share the role, required skills, experience, budget and hiring preferences.",
        },
        {
          num: "02",
          title: "We find suitable talent",
          text: "We identify professionals through relevant talent networks and recruitment channels.",
        },
        {
          num: "03",
          title: "Review your shortlist",
          text: "Evaluate profiles, experience, skills and available assessments.",
        },
        {
          num: "04",
          title: "Interview & select",
          text: "Meet shortlisted candidates and choose the right person for your team.",
        },
        {
          num: "05",
          title: "Hire & onboard",
          text: "Complete the hiring process with additional onboarding support where needed.",
        },
      ],
      eyebrow: "OUR RECRUITMENT PROCESS",
      titleWidth: 720,
      title: "From your hiring brief to your next great hire",
      id: "how",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Self-Service Hiring",
          plan: true,
          sub: "Hire independently, with the right tools",
          text: "Post jobs, browse talent, manage applicants and track recruitment progress.",
          action: {
            label: "Create Employer Account",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          title: "Talent Search & Recruitment",
          plan: true,
          sub: "Let us handle the search",
          text: "Get support with candidate sourcing, screening, shortlisting and interviews.",
          action: {
            label: "Start a Talent Search",
            href: "/talent-search",
            variant: "yellow",
          },
        },
        {
          title: "Talent & Freelancer Marketplace",
          plan: true,
          sub: "Find professionals for flexible work",
          text: "Browse profiles, review portfolios and discover freelancers or contractors.",
          action: {
            label: "Browse Talent Marketplace",
            href: "/hire-marketplace",
            variant: "outline",
          },
        },
        {
          title: "Employer of Record",
          plan: true,
          sub: "Employ internationally with less complexity",
          text: "Access employment contracts, payroll and compliance support in supported countries.",
          action: {
            label: "Explore EOR",
            href: "/eor",
            variant: "outline",
          },
        },
        {
          title: "Managed Workforce & Outsourcing",
          plan: true,
          sub: "Hand us a project and we staff it",
          text: "Build dedicated teams or outsource selected business operations.",
          action: {
            label: "Explore Outsourcing",
            href: "/outsourcing",
            variant: "outline",
          },
        },
      ],
      eyebrow: "FLEXIBLE WAYS TO WORK WITH US",
      titleWidth: 860,
      title: "Choose the right solution for your business",
      align: "center",
    },
    {
      type: "note",
      inside: true,
      plain: "center",
      text: "Pricing depends on the selected product, service and engagement requirements.",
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
          text: "AI Engineers · ML Engineers · AI Researchers · Generative AI Engineers · Agentic AI Engineers · LLM Engineers",
          action: {
            label: "Hire AI Talent",
            href: "/cavaliers-ai",
            variant: "outline",
          },
        },
        {
          title: "Data & Analytics",
          plan: true,
          text: "Data Analysts · Data Engineers · Data Scientists · BI Specialists",
          action: {
            label: "Hire Data Talent",
            href: "/hire",
            variant: "yellow",
          },
        },
        {
          title: "Software Development",
          plan: true,
          text: "Frontend · Backend · Full-Stack · Mobile Developers",
          action: {
            label: "Hire Developers",
            href: "/hire",
            variant: "outline",
          },
        },
        {
          title: "Cloud, DevOps & Cybersecurity",
          plan: true,
          text: "DevOps Engineers · Cloud Engineers · Infrastructure Specialists · Cybersecurity Engineers",
          action: {
            label: "Hire Engineers",
            href: "/hire",
            variant: "outline",
          },
        },
        {
          title: "Product, Design & Business",
          plan: true,
          text: "Product Managers · UI/UX Designers · Digital Marketers · Sales Professionals · Operations Managers",
          action: {
            label: "Browse Talent",
            href: "/find-talent",
            variant: "outline",
          },
        },
      ],
      eyebrow: "TALENT SPECIALISATIONS",
      titleWidth: 860,
      title: "Find the skills your business needs",
      align: "center",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Access to Skilled Talent",
          plan: true,
          text: "Find professionals across AI, data, engineering, design and business functions.",
        },
        {
          title: "Practical Talent Pipeline",
          plan: true,
          text: "Access eligible professionals from Ayonaire Academy and other talent networks.",
        },
        {
          title: "Skills-Based Screening",
          plan: true,
          text: "Assess relevant experience, technical skills, portfolios and role suitability.",
        },
        {
          title: "Flexible Hiring Options",
          plan: true,
          text: "Choose permanent employees, freelancers, contractors or dedicated teams.",
        },
        {
          title: "Global Employment Support",
          plan: true,
          text: "Explore EOR, international payroll and employment administration in supported markets.",
        },
        {
          title: "Workforce Management",
          plan: true,
          text: "Manage employees, attendance, performance, projects and daily HR operations.",
          action: {
            label: "Work With Cavaliers OS",
            href: "/hire",
            variant: "outline",
          },
        },
      ],
      eyebrow: "WHY BUSINESSES CHOOSE US",
      titleWidth: 860,
      title: "What’s behind each service",
      align: "center",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Employee Management",
          plan: true,
          text: "Organise employee records, onboarding and documentation.",
        },
        {
          title: "Time, Attendance & Leave",
          plan: true,
          text: "Track working hours, attendance, leave requests and approvals.",
        },
        {
          title: "Payroll & Benefits",
          plan: true,
          text: "Manage employee compensation, payroll and applicable benefits.",
        },
        {
          title: "Performance Management",
          plan: true,
          text: "Set goals, track KPIs and conduct performance reviews.",
        },
        {
          title: "Project & Task Management",
          plan: true,
          text: "Assign responsibilities, manage deadlines and monitor progress.",
        },
        {
          title: "HR Automation",
          plan: true,
          text: "Simplify recurring requests, approvals and administrative workflows.",
          action: {
            label: "Explore Workforce Management",
            href: "/hr",
            variant: "outline",
          },
        },
      ],
      eyebrow: "WORKFORCE MANAGEMENT",
      titleWidth: 860,
      title: "Hiring is just the beginning",
      lead: ["Manage your people, projects and daily operations with Cavaliers OS."],
      align: "center",
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about getting started",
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
            q: "How do I start hiring through Cavaliers OS?",
            a: [
              "Create an employer account or submit a hiring request to choose the right recruitment service.",
            ],
          },
          {
            q: "Can I post jobs myself?",
            a: [
              "Yes. The employer platform supports job advertising and applicant management, subject to account approval and availability.",
            ],
          },
          {
            q: "Are candidates vetted?",
            a: [
              "Screening may include profile reviews, relevant skills assessments, portfolio evaluations and interviews, depending on the service.",
            ],
          },
          {
            q: "Can I hire freelancers?",
            a: [
              "Yes. Our Talent & Freelancer Marketplace supports freelance and contract talent discovery.",
            ],
          },
          {
            q: "Can Cavaliers OS help us build an entire team?",
            a: ["Yes. We provide recruitment support for dedicated technical and business teams."],
          },
          {
            q: "Can we hire internationally?",
            a: [
              "EOR and global employment arrangements support international hiring in available markets.",
            ],
          },
          {
            q: "Do we need to use every Cavaliers OS product?",
            a: ["No. Choose the products and services relevant to your business."],
          },
          {
            q: "How much does it cost?",
            a: [
              "Pricing depends on the selected solution, recruitment model and service requirements.",
            ],
          },
          {
            q: "How long does recruitment take?",
            a: ["Timelines depend on the role, experience level and candidate availability."],
          },
          {
            q: "What happens after we hire?",
            a: ["Explore employee management, payroll, performance and other workforce solutions."],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Your next great hire starts here",
      lead: [
        "Find skilled professionals, build your team and manage your workforce with Cavaliers OS.",
      ],
      actions: [
        {
          label: "Start Hiring",
          href: "/hire",
          variant: "yellow",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
