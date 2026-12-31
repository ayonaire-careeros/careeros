import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "talent-search",
  template: "employer-solution",
  title: "Talent Search & Recruitment",
  description:
    "Find, assess and hire skilled professionals across AI, technology and business functions in Africa and beyond.",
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
          label: "Talent Search & Recruitment",
        },
      ],
      eyebrow: "HIRE · TALENT SEARCH & RECRUITMENT",
      title: "Recruiters who know your market",
      lead: "Find, assess and hire skilled professionals across AI, technology and business functions in Africa and beyond.",
      actions: [
        {
          label: "Start a Talent Search",
          href: "/talent-search",
          variant: "green",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: [
        "Contingent Recruitment",
        "Retained Search",
        "Executive Search",
        "Specialist Recruitment",
      ],
      image: "/assets/images/people/t2.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Search",
          value: "ML Engineer",
          sub: "Sourcing in progress",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Shortlist",
          value: "4 candidates",
          progress: 64,
        },
      ],
    },
    {
      type: "glance",
      tone: "white",
      eyebrow: "RECRUITMENT MADE SIMPLER",
      titleWidth: 720,
      title: "How we run a search",
      items: [
        {
          title: "Who is it for?",
          text: "Startups, growing businesses, enterprises and hiring teams.",
        },
        {
          title: "What problem do we solve?",
          text: "Hard-to-fill roles, unsuitable applicants and time-consuming recruitment.",
        },
        {
          title: "What do we handle?",
          text: "Sourcing, screening, shortlisting and interview coordination.",
        },
        {
          title: "What can you expect?",
          text: "Relevant candidate shortlists and a structured hiring process.",
        },
        {
          title: "Why Cavaliers OS?",
          text: "Specialist talent networks, practical screening and recruitment support.",
        },
        {
          title: "What's next?",
          text: "Share your hiring requirements to begin your search.",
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
          icon: "i99789d",
          title: "Dedicated recruitment support",
          text: "Work with a recruitment specialist who coordinates your hiring process.",
          span: 4,
        },
        {
          icon: "i893406",
          title: "Candidate sourcing",
          text: "Access professionals through relevant talent networks and recruitment channels.",
          span: 2,
        },
        {
          icon: "idfb441",
          title: "Screening & assessment",
          text: "Review candidate skills, experience, portfolios and role suitability.",
          span: 2,
        },
        {
          icon: "i44f264",
          title: "Candidate shortlisting",
          text: "Receive relevant candidate profiles and available assessment information.",
          span: 2,
        },
        {
          icon: "i953445",
          title: "Interview coordination",
          text: "Get support scheduling interviews, collecting feedback and coordinating next steps.",
          span: 2,
        },
        {
          icon: "i07e3e0",
          title: "Offer & hiring support",
          text: "Get assistance with offer coordination, references and hiring arrangements where agreed.",
          span: 6,
        },
      ],
      eyebrow: "RECRUITMENT SUPPORT",
      titleWidth: 720,
      title: "We search, you make the final call",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i99789d",
          kicker: "01",
          title: "Contingent recruitment",
          sub: "Hire qualified professionals for open roles",
          text: "Suitable for standard vacancies, mid-level positions and multi-role hiring. Candidate sourcing and recommendations under agreed recruitment terms.",
        },
        {
          icon: "ide41bc",
          kicker: "02",
          title: "Retained recruitment",
          sub: "A focused search for critical positions",
          text: "Suitable for specialist, senior and business-critical roles requiring dedicated attention. A structured search under an agreed retained engagement.",
        },
        {
          icon: "ia1aaca",
          kicker: "03",
          title: "Executive search",
          sub: "Find leaders who can move your business forward",
          text: "Suitable for executives, directors and senior leadership positions. Targeted sourcing, candidate evaluation and confidential search where required.",
        },
      ],
      eyebrow: "FLEXIBLE RECRUITMENT OPTIONS",
      titleWidth: 720,
      title: "Search options for different roles",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "ic6f087",
          kicker: "01",
          title: "AI & machine learning",
          chips: [
            "AI Engineers",
            "ML Engineers",
            "AI Researchers",
            "Generative AI Engineers",
            "Agentic AI Engineers",
            "LLM Engineers",
            "Forward Deployed AI Engineers",
          ],
        },
        {
          icon: "i149ad4",
          kicker: "02",
          title: "Data & analytics",
          chips: [
            "Data Analysts",
            "Data Engineers",
            "Data Scientists",
            "Business Intelligence Specialists",
          ],
        },
        {
          icon: "id89e2e",
          kicker: "03",
          title: "Software development",
          chips: [
            "Frontend Developers",
            "Backend Developers",
            "Full-Stack Developers",
            "Mobile Developers",
            "Software Engineers",
          ],
        },
        {
          icon: "i24bf81",
          kicker: "04",
          title: "Cloud, DevOps & cybersecurity",
          chips: [
            "DevOps Engineers",
            "Cloud Engineers",
            "Infrastructure Engineers",
            "Cybersecurity Specialists",
          ],
        },
        {
          icon: "i44f264",
          kicker: "05",
          title: "Product, design & business",
          chips: [
            "Product Managers",
            "Product Designers",
            "UI/UX Designers",
            "Business Analysts",
            "Project Managers",
          ],
        },
        {
          icon: "idfd41e",
          kicker: "06",
          title: "Marketing, sales & operations",
          chips: [
            "Growth Marketers",
            "Digital Marketers",
            "Sales Professionals",
            "Operations Managers",
            "Business Development Professionals",
          ],
        },
      ],
      eyebrow: "TALENT SPECIALISATIONS",
      titleWidth: 720,
      title: "From AI engineers to business leaders",
      lead: ["Recruit professionals across technical, specialist and business functions."],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Share your brief",
          text: "Tell us the role, skills, experience, budget and hiring requirements.",
        },
        {
          num: "02",
          title: "We search for talent",
          text: "We identify suitable professionals across relevant talent networks.",
        },
        {
          num: "03",
          title: "We screen & shortlist",
          text: "We evaluate candidates against your requirements and agreed assessments.",
        },
        {
          num: "04",
          title: "You interview & select",
          text: "Meet shortlisted candidates and choose the right fit for your team.",
        },
        {
          num: "05",
          title: "We support the hire",
          text: "Get assistance with offers, references and onboarding coordination.",
        },
      ],
      eyebrow: "OUR RECRUITMENT PROCESS",
      titleWidth: 720,
      title: "From hiring brief to your next great hire",
      id: "how",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "WHY WORK WITH US",
      title: "A recruitment partner that understands talent",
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
            title: "Specialist Talent Network",
            text: "Access professionals across AI, data, software engineering and business functions.",
          },
          {
            num: "02",
            title: "Ayonaire Academy talent pipeline",
            text: "Discover eligible professionals from Ayonaire Academy and other recruitment channels.",
          },
          {
            num: "03",
            title: "Skills-based recruitment",
            text: "Assess practical skills, relevant experience, projects and role requirements.",
          },
          {
            num: "04",
            title: "Flexible recruitment models",
            text: "Choose contingent recruitment, retained search, executive search or custom hiring.",
          },
          {
            num: "05",
            title: "Technical & business recruitment",
            text: "Find specialist engineers, experienced professionals and business talent.",
          },
          {
            num: "06",
            title: "Support beyond recruitment",
            text: "Explore global employment, outsourcing, payroll and workforce management solutions.",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "white",
      columns: 4,
      layout: "grid",
      cards: [
        {
          icon: "i24cfea",
          title: "Employer of Record",
          text: "Employ professionals internationally through available EOR arrangements.",
        },
        {
          icon: "icd4dbc",
          title: "Managed workforce & outsourcing",
          text: "Build dedicated teams and outsource selected business operations.",
        },
        {
          icon: "i893406",
          title: "HRIS & employee management",
          text: "Manage employee records, onboarding, attendance and leave.",
        },
        {
          icon: "i149ad4",
          title: "Performance management",
          text: "Set goals, monitor KPIs and review employee performance.",
        },
      ],
      eyebrow: "EMPLOY · MANAGE",
      titleWidth: 720,
      title: "Hiring is just the beginning",
      lead: ["Access additional services to employ, organise and manage your team."],
    },
    {
      type: "statement",
      tone: "cream",
      eyebrow: "RECRUITMENT EXPERIENCES",
      titleWidth: 940,
      title: "Great hires make a difference",
      leadWidth: 760,
      lead: ["See how businesses find the right people through Cavaliers OS."],
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about talent search",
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
            q: "How does Cavaliers OS find candidates?",
            a: [
              "We source professionals through our talent marketplace, eligible Ayonaire Academy talent and other recruitment channels.",
            ],
          },
          {
            q: "Are candidates vetted before being recommended?",
            a: [
              "Screening may include experience reviews, skills assessments, portfolio evaluations, interviews and agreed verification checks.",
            ],
          },
          {
            q: "How quickly can you provide candidates?",
            a: ["Timelines depend on the role, required experience and candidate availability."],
          },
          {
            q: "What's the difference between contingent and retained recruitment?",
            a: [
              "Contingent recruitment generally follows an agreed success-based model. Retained recruitment involves a dedicated search arrangement.",
            ],
          },
          {
            q: "Do you recruit senior executives?",
            a: [
              "Yes. Our executive search offering covers senior management, directors and leadership positions.",
            ],
          },
          {
            q: "Can you recruit AI engineers and technical specialists?",
            a: [
              "Yes. We support recruitment across AI, machine learning, data, software development, cloud, DevOps and cybersecurity.",
            ],
          },
          {
            q: "Can you help us hire several people?",
            a: [
              "Yes. We support individual positions, multi-role hiring and dedicated team recruitment.",
            ],
          },
          {
            q: "Do you recruit internationally?",
            a: [
              "Our recruitment offering covers African and international talent markets, subject to sourcing and service availability.",
            ],
          },
          {
            q: "Can you help with onboarding and employment?",
            a: [
              "Yes. We offer relevant onboarding, EOR and workforce management solutions where available.",
            ],
          },
          {
            q: "How much does recruitment cost?",
            a: ["Pricing depends on the recruitment model, role and agreed service requirements."],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      details: [
        {
          icon: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="m16 11 2 2 4-4"/>',
          title: "Specialist recruiters",
          text: "People who understand the roles they hire for.",
        },
        {
          icon: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
          title: "Structured process",
          text: "Sourcing, screening, shortlisting and interviews.",
        },
      ],
      title: "Start your talent search",
      lead: [
        "Share the role, skills and timeline. Our recruiters will review your brief within one business day.",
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
          submit: "Request Talent Search",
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
      title: "Tell us who you're looking for",
      lead: [
        "One specialist, several employees or an entire team. Share your requirements and let's begin your search.",
      ],
      actions: [
        {
          label: "Start a Talent Search",
          href: "/talent-search",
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
