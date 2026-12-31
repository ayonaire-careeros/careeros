import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hire",
  template: "employer-solution",
  title: "Hire Talent",
  description:
    "Hire qualified professionals across AI, technology and business functions, from individual specialists to entire teams.",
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
          label: "Hire Talent",
        },
      ],
      eyebrow: "HIRE · RECRUITMENT · TALENT ACQUISITION",
      title: "Hire people who are ready for the role",
      lead: "Hire qualified professionals across AI, technology and business functions, from individual specialists to entire teams.",
      actions: [
        {
          label: "Find Talent",
          href: "/find-talent",
          variant: "green",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: [
        "Permanent Hires",
        "Technical Recruitment",
        "Freelancers",
        "Contract Talent",
        "Dedicated Teams",
      ],
      image: "/assets/images/photos/case.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Shortlist ready",
          value: "5 vetted candidates",
          sub: "Reviewed against your brief",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Hiring progress",
          value: "3 in final round",
          progress: 72,
        },
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "THE CHALLENGE",
      titleWidth: 940,
      title: "Why hiring takes so long, and how we shorten it",
      leadWidth: 760,
      lead: [
        "Too many applications. Too few qualified candidates. Too much time spent searching and screening.",
        "Cavaliers OS helps you find, assess and hire professionals who meet your requirements.",
      ],
      actions: [
        {
          label: "Start Hiring",
          href: "#apply",
          variant: "green",
        },
      ],
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Talent Search & Recruitment",
          plan: true,
          sub: "Find the right people for your business",
          text: "Get support with candidate sourcing, screening, shortlisting and interviews.",
          action: {
            label: "Start a Talent Search",
            href: "/talent-search",
            variant: "outline",
          },
        },
        {
          title: "Specialist AI & Technical Recruitment",
          plan: true,
          sub: "Hire the people who build what's next",
          text: "Find AI engineers, data specialists, software developers, cloud engineers and other technical professionals.",
          action: {
            label: "Hire Tech Talent",
            href: "#apply",
            variant: "yellow",
          },
        },
        {
          title: "Talent & Freelancer Marketplace",
          plan: true,
          sub: "Find talent for your next project",
          text: "Browse professional profiles, portfolios and skills to discover freelancers and contractors.",
          action: {
            label: "Browse Talent Marketplace",
            href: "/hire-marketplace",
            variant: "outline",
          },
        },
        {
          title: "Dedicated Teams",
          plan: true,
          sub: "Build a team with the right skills",
          text: "Recruit professionals across AI, software, data, design and product development.",
          action: {
            label: "Build My Team",
            href: "/embedded-teams",
            variant: "outline",
          },
        },
        {
          title: "Contract & Flexible Staffing",
          plan: true,
          sub: "The talent you need, when you need it",
          text: "Hire professionals for temporary roles, fixed-term contracts and project-based work.",
          action: {
            label: "Find Contract Talent",
            href: "/hire-marketplace",
            variant: "outline",
          },
        },
        {
          title: "Executive Search",
          plan: true,
          sub: "Find leaders who can move your business forward",
          text: "Get recruitment support for senior management, executive and business-critical positions.",
          action: {
            label: "Explore Executive Search",
            href: "/talent-search",
            variant: "outline",
          },
        },
      ],
      eyebrow: "FLEXIBLE WAYS TO HIRE",
      titleWidth: 860,
      title: "Whatever your hiring needs, we've got a solution",
      lead: [
        "From permanent employees to specialist teams, find the right hiring arrangement for your business.",
      ],
      align: "center",
    },
    {
      after: [{ label: "Start Hiring", href: "#apply", variant: "green" }],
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
          title: "We search for talent",
          text: "We identify relevant professionals through our talent network and recruitment channels.",
        },
        {
          num: "03",
          title: "Review your shortlist",
          text: "Evaluate suitable profiles, experience, portfolios and available assessments.",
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
      eyebrow: "OUR HIRING PROCESS",
      titleWidth: 720,
      title: "From your hiring brief to your next great hire",
      id: "how",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 4,
      layout: "grid",
      cards: [
        {
          title: "AI Talent",
          plan: true,
          sub: "Build intelligent products with the right experts",
          text: "AI Engineers · ML Engineers · AI Researchers · Generative AI Engineers · Agentic AI Engineers · LLM Engineers",
          action: {
            label: "Hire AI Talent",
            href: "/cavaliers-ai",
            variant: "outline",
          },
        },
        {
          title: "Data Talent",
          plan: true,
          sub: "Turn your data into business value",
          text: "Data Analysts · Data Engineers · Data Scientists · Analytics Engineers · BI Specialists",
          action: {
            label: "Hire Data Talent",
            href: "#apply",
            variant: "yellow",
          },
        },
        {
          title: "Developer Talent",
          plan: true,
          sub: "Build better digital products",
          text: "Frontend Developers · Backend Developers · Full-Stack Developers · Mobile Developers · Software Engineers",
          action: {
            label: "Hire Developers",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Engineering Talent",
          plan: true,
          sub: "Build secure, reliable infrastructure",
          text: "DevOps Engineers · Cloud Engineers · Infrastructure Engineers · Cybersecurity Specialists",
          action: {
            label: "Hire Engineers",
            href: "#apply",
            variant: "outline",
          },
        },
      ],
      eyebrow: "AI · DATA · DEVELOPERS · ENGINEERING",
      titleWidth: 860,
      title: "Build the team behind your next big idea",
      lead: ["Find the technical professionals your products, platforms and projects need."],
      align: "center",
    },
    {
      type: "table",
      tone: "white",
      eyebrow: "TALENT SPECIALISATIONS",
      titleWidth: 720,
      title: "From technical experts to business professionals",
      lead: ["Find professionals across the skills your organisation needs."],
      head: ["Category", "Professionals"],
      rows: [
        [
          "AI & Machine Learning",
          "AI Engineers, ML Engineers, AI Researchers, LLM Engineers, AI Product Managers",
        ],
        ["Data & Analytics", "Data Analysts, Data Engineers, Data Scientists, BI Analysts"],
        ["Software Development", "Frontend, Backend, Full-Stack, Mobile and Software Developers"],
        ["Cloud & Cybersecurity", "DevOps Engineers, Cloud Engineers, Cybersecurity Specialists"],
        [
          "Product & Design",
          "Product Managers, Product Designers, UI/UX Designers, Business Analysts",
        ],
        [
          "Marketing & Growth",
          "Growth Marketers, Digital Marketers, Sales and Business Development Professionals",
        ],
        [
          "Business & Operations",
          "Project Managers, Operations Managers, Customer Support, Virtual Assistants",
        ],
      ],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Profile & experience review",
          text: "Review qualifications, work history and professional experience.",
        },
        {
          num: "02",
          title: "Skills assessment",
          text: "Evaluate relevant technical and professional competencies.",
        },
        {
          num: "03",
          title: "Portfolio & project review",
          text: "Examine practical work, projects and demonstrated experience.",
        },
        {
          num: "04",
          title: "Interview assessment",
          text: "Assess communication, role understanding and professional readiness.",
        },
        {
          num: "05",
          title: "References & verification",
          text: "Complete relevant checks based on the role and agreed requirements.",
        },
      ],
      eyebrow: "TALENT SCREENING & ASSESSMENT",
      titleWidth: 720,
      title: "We test how people work, not just what they know",
      lead: [
        "We look beyond the résumé to assess relevant skills, practical experience and role suitability.",
      ],
      id: "how",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "iedfb2b",
          title: "Browse talent profiles",
          text: "Discover professionals across different skills and industries.",
        },
        {
          icon: "i471246",
          title: "Review portfolios",
          text: "Explore previous work, experience and completed projects.",
        },
        {
          icon: "i016f3d",
          title: "Search by skills",
          text: "Find talent based on your project requirements.",
        },
        {
          icon: "ia1aaca",
          title: "Discover freelancers",
          text: "Explore professionals interested in contract and freelance work.",
        },
        {
          icon: "idfb441",
          title: "Shortlist talent",
          text: "Save profiles and organise potential candidates.",
        },
        {
          icon: "i496252",
          title: "Request a specialist",
          text: "Get help finding professionals for specific requirements.",
        },
      ],
      eyebrow: "FREELANCERS · CONTRACTORS · INDEPENDENT PROFESSIONALS",
      titleWidth: 720,
      title: "Not every project needs a full-time employee",
      lead: [
        "Find freelancers and independent professionals for short-term projects, specialised tasks and ongoing contracts.",
      ],
    },
    {
      type: "cards",
      tone: "cream",
      columns: 4,
      layout: "grid",
      cards: [
        {
          title: "Permanent Hiring",
          plan: true,
          text: "Recruit employees for long-term roles within your organisation.",
          action: {
            label: "Hire Employees",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Contract & Freelance Hiring",
          plan: true,
          text: "Engage independent professionals for flexible and project-based work.",
          action: {
            label: "Hire Freelancers",
            href: "/hire-marketplace",
            variant: "yellow",
          },
        },
        {
          title: "Dedicated Team Recruitment",
          plan: true,
          text: "Assemble professionals with complementary skills for your business.",
          action: {
            label: "Build a Team",
            href: "/embedded-teams",
            variant: "outline",
          },
        },
        {
          title: "Managed Workforce & Outsourcing",
          plan: true,
          text: "Access dedicated teams, workforce coordination and managed business operations.",
          action: {
            label: "Explore Outsourcing",
            href: "/outsourcing",
            variant: "outline",
          },
        },
      ],
      eyebrow: "WAYS TO WORK WITH US",
      titleWidth: 860,
      title: "Hire the way your business works",
      lead: ["Choose the arrangement that fits your needs, budget and team."],
      align: "center",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          icon: "i127047",
          title: "Startups",
          text: "Find developers, designers, marketers and professionals who can help you build.",
          span: 4,
        },
        {
          icon: "i5b37d4",
          title: "Growing businesses",
          text: "Expand your team across technology, operations, marketing and management.",
          span: 2,
        },
        {
          icon: "i61f0c3",
          title: "Enterprises",
          text: "Get structured recruitment support for specialist and multi-role hiring.",
          span: 2,
        },
        {
          icon: "id58439",
          title: "AI labs & technology companies",
          text: "Find AI researchers, machine learning engineers, developers and technical specialists.",
          span: 2,
        },
        {
          icon: "iecd9a7",
          title: "International businesses",
          text: "Recruit professionals across African and international talent markets.",
          span: 2,
        },
      ],
      eyebrow: "BUILT FOR BUSINESSES OF EVERY SIZE",
      titleWidth: 720,
      title: "From your first hire to your next big team",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "WHY HIRE WITH US",
      title: "The talent. the expertise. the support",
      actions: [
        {
          label: "Get Started",
          href: "#apply",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Access to skilled professionals",
            text: "Find talent across AI, data, software engineering and business functions.",
          },
          {
            num: "02",
            title: "Practical talent pipeline",
            text: "Access eligible professionals from Ayonaire Academy and other talent networks.",
          },
          {
            num: "03",
            title: "Skills-based screening",
            text: "Evaluate relevant capabilities, experience and practical work.",
          },
          {
            num: "04",
            title: "Flexible hiring options",
            text: "Choose permanent recruitment, freelancers, contractors or dedicated teams.",
          },
          {
            num: "05",
            title: "Recruitment support",
            text: "Get assistance with sourcing, shortlisting, interviews and hiring coordination.",
          },
          {
            num: "06",
            title: "Beyond recruitment",
            text: "Explore employment, payroll and workforce management solutions when needed.",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Employer of Record",
          plan: true,
          text: "Employ international professionals through supported EOR arrangements.",
          action: {
            label: "Explore EOR",
            href: "/eor",
            variant: "outline",
          },
        },
        {
          title: "Payroll & Compensation",
          plan: true,
          text: "Manage compensation, payroll records and applicable workforce payments.",
          action: {
            label: "Explore Payroll",
            href: "/hr-payroll",
            variant: "yellow",
          },
        },
        {
          title: "HRIS & Employee Management",
          plan: true,
          text: "Organise onboarding, employee records, attendance and leave.",
          action: {
            label: "Manage Employees",
            href: "/hr-employee",
            variant: "outline",
          },
        },
        {
          title: "Performance Management",
          plan: true,
          text: "Track employee goals, KPIs and performance reviews.",
          action: {
            label: "Manage Performance",
            href: "/hr-performance",
            variant: "outline",
          },
        },
        {
          title: "Project & Task Management",
          plan: true,
          text: "Assign responsibilities, manage deadlines and track work.",
          action: {
            label: "Manage Projects",
            href: "/hr-projects",
            variant: "outline",
          },
        },
      ],
      eyebrow: "EMPLOY · MANAGE",
      titleWidth: 860,
      title: "After the hire: contracts, payroll and onboarding",
      lead: ["Access additional services to employ, organise and manage your workforce."],
      align: "center",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          meta: { label: "Pricing", value: "Platform-based plans." },
          title: "Self-Service Hiring",
          plan: true,
          sub: "Search and hire independently",
          list: [
            "Employer Profile",
            "Job Advertising",
            "Applicant Management",
            "Talent Discovery",
            "Recruitment Pipeline",
          ],
          action: {
            label: "Create Employer Account",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          meta: { label: "Pricing", value: "Based on recruitment requirements." },
          title: "Assisted Talent Search",
          plan: true,
          sub: "Let us handle the search",
          list: [
            "Hiring Brief Review",
            "Candidate Sourcing",
            "Screening & Shortlisting",
            "Interview Coordination",
            "Recruitment Support",
          ],
          action: {
            label: "Request Talent Search",
            href: "/talent-search",
            variant: "yellow",
          },
        },
        {
          meta: { label: "Pricing", value: "Custom quotation." },
          title: "Custom & Specialist Hiring",
          plan: true,
          sub: "For complex and specialist roles",
          list: [
            "Executive Search",
            "Specialist Recruitment",
            "Dedicated Team Hiring",
            "Multi-Role Recruitment",
            "Custom Hiring Support",
          ],
          action: {
            label: "Request a Proposal",
            href: "#apply",
            variant: "outline",
          },
        },
      ],
      eyebrow: "RECRUITMENT & HIRING OPTIONS",
      titleWidth: 860,
      title: "Find the right plan for your hiring needs",
      align: "center",
      id: "pricing",
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "RECRUITMENT EXPERIENCES",
      titleWidth: 940,
      title: "Great hires make a difference",
      leadWidth: 760,
      lead: ["See how businesses find the talent and expertise they need through Cavaliers OS."],
    },
    {
      type: "split",
      tone: "cream",
      title: "Questions about hiring",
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
            q: "What types of professionals can I hire?",
            a: [
              "We support recruitment across AI, data, software development, product, design, marketing, operations and other business functions.",
            ],
          },
          {
            q: "How do I start hiring through Cavaliers OS?",
            a: ["Create an employer account, browse talent or submit a hiring request."],
          },
          {
            q: "Are candidates vetted?",
            a: [
              "Screening may include experience reviews, relevant assessments, interviews and verification checks, depending on the service.",
            ],
          },
          {
            q: "Where do your candidates come from?",
            a: [
              "Our sourcing channels include eligible Ayonaire Academy professionals, Cavaliers OS talent profiles and other recruitment networks.",
            ],
          },
          {
            q: "Can I hire freelancers?",
            a: [
              "Yes. Our Talent & Freelancer Marketplace supports freelance and contract talent discovery.",
            ],
          },
          {
            q: "Can I hire an entire team?",
            a: ["Yes. We provide recruitment support for dedicated teams and multiple positions."],
          },
          {
            q: "Do you recruit internationally?",
            a: [
              "Our recruitment offering covers African and international talent markets, subject to sourcing and service availability.",
            ],
          },
          {
            q: "How long does recruitment take?",
            a: ["Timelines depend on the role, requirements and candidate availability."],
          },
          {
            q: "How much does hiring cost?",
            a: ["Pricing depends on the service, recruitment model and hiring requirements."],
          },
          {
            q: "Can Cavaliers OS manage employees after hiring?",
            a: [
              "Yes. We also offer HR, employment and workforce management solutions, subject to service availability.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      details: [
        {
          icon: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
          title: "Vetted shortlists",
          text: "Candidates assessed against your brief.",
        },
        {
          icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
          title: "One partner",
          text: "From hiring to EOR and workforce management.",
        },
      ],
      title: "Tell us who you need",
      lead: [
        "Share the role and we’ll come back with the right hiring route, from self-service to a full search.",
      ],
      side: {
        kind: "form",
        form: {
          rows: [
            [
              {
                name: "name",
                label: "Full name",
                kind: "text",
                placeholder: "Ada Okafor",
                required: true,
              },
              {
                name: "email",
                label: "Work email",
                kind: "email",
                placeholder: "you@company.com",
                required: true,
              },
            ],
            [
              {
                name: "company",
                label: "Company name",
                kind: "text",
                placeholder: "Your company",
                required: true,
              },
              {
                name: "role",
                label: "Role you’re hiring for",
                kind: "text",
                placeholder: "e.g. Senior ML Engineer",
                required: true,
              },
            ],
            [
              {
                name: "when",
                label: "When do you need to start?",
                kind: "select",
                required: true,
                options: ["Immediately", "Within 30 days", "In 1–3 months", "Just exploring"],
              },
            ],
            [
              {
                name: "msg",
                label: "How can we help?",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us a little about what you need…",
              },
            ],
          ],
          consent: {
            text: "I agree to the Privacy Policy and to be contacted about my request.",
            link: {
              label: "Privacy Policy",
              href: "/privacy",
            },
          },
          submit: "Start Hiring",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "cta",
      title: "Tell us who you need and we’ll start the search",
      lead: [
        "One specialist, several employees or an entire team. Start with your hiring requirements.",
      ],
      actions: [
        {
          label: "Start Hiring",
          href: "#apply",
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
