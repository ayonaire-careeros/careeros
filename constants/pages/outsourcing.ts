import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "outsourcing",
  template: "employer-solution",
  title: "Workforce Outsourcing",
  description:
    "Outsource business operations, build dedicated teams and access specialist talent without managing every detail yourself.",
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
          label: "Employer of Record & Outsourcing",
          href: "/eor",
        },
        {
          label: "Workforce Outsourcing",
        },
      ],
      eyebrow: "OUTSOURCING · MANAGED TEAMS · STAFF AUGMENTATION",
      title: "Outsource a team, a process or a whole project",
      lead: "Outsource business operations, build dedicated teams and access specialist talent without managing every detail yourself.",
      actions: [
        {
          label: "Outsource With Us",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: ["Staff Augmentation", "Managed Teams", "BPO", "Project Outsourcing"],
      image: "/assets/images/photos/in2.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Managed team",
          value: "6 specialists",
          sub: "Customer support · Ops",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "SLA",
          value: "On track",
          progress: 88,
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
          title: "Staff Augmentation",
          plan: true,
          sub: "Extra talent for your existing team",
          text: "Add skilled professionals when you need additional capacity or expertise.",
          action: {
            label: "Augment My Team",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Managed Workforce & Dedicated Teams",
          plan: true,
          sub: "A managed team, run by us",
          text: "Build dedicated teams with recruitment, onboarding, coordination and performance support.",
          action: {
            label: "Build a Managed Team",
            href: "#apply",
            variant: "yellow",
          },
        },
        {
          title: "Business Process Outsourcing (BPO)",
          plan: true,
          sub: "Let us handle the day-to-day",
          text: "Outsource customer support, administration, back-office operations and recurring business processes.",
          action: {
            label: "Outsource Operations",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Project-Based Outsourcing",
          plan: true,
          sub: "A team put together for your project",
          text: "Engage specialists for defined projects, from software development to business automation.",
          action: {
            label: "Outsource a Project",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "AI, Data & Technology Outsourcing",
          plan: true,
          sub: "Technical expertise when you need it",
          text: "Access AI engineers, data specialists, developers and cloud professionals for technical projects.",
          action: {
            label: "Outsource Tech Projects",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Virtual Assistants & Administrative Support",
          plan: true,
          sub: "Back-office work off your plate",
          text: "Get support with scheduling, research, customer communication and daily administrative tasks.",
          action: {
            label: "Get Admin Support",
            href: "#apply",
            variant: "outline",
          },
        },
      ],
      eyebrow: "WHAT WE DO",
      titleWidth: 860,
      title: "Why companies outsource with us",
      lead: [
        "From daily operations to specialist projects, get the people and support your business needs.",
      ],
      align: "center",
    },
    {
      type: "cards",
      backdrop: true,
      tone: "cream",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i9a792d",
          kicker: "01",
          title: "Technology & engineering",
          list: [
            "Software & Web Development",
            "AI & Machine Learning",
            "Generative AI & Agentic AI",
            "Data Engineering & Analytics",
            "Cloud, DevOps & Infrastructure",
            "Product Design & Development",
          ],
        },
        {
          icon: "i48cd29",
          kicker: "02",
          title: "Business & operations",
          list: [
            "Customer Support",
            "Virtual Assistance",
            "Administrative Operations",
            "Data Entry & Processing",
            "Research & Documentation",
            "Back-Office Support",
          ],
        },
        {
          icon: "ie41bf0",
          kicker: "03",
          title: "Sales, marketing & growth",
          list: [
            "Sales Development",
            "Lead Generation",
            "Digital Marketing",
            "Social Media Management",
            "Marketing Operations",
            "Customer Relationship Support",
          ],
        },
        {
          icon: "i7ad64d",
          kicker: "04",
          title: "Project & workforce operations",
          list: [
            "Dedicated Project Teams",
            "Project Coordination",
            "Technical Support",
            "Team Administration",
            "Performance Reporting",
            "Workforce Operations",
          ],
        },
      ],
      eyebrow: "OUR CAPABILITIES",
      titleWidth: 720,
      title: "Work we can take on",
    },
    {
      after: [{ label: "Get Started", href: "#apply", variant: "green" }],
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Tell us what you need",
          text: "Share the work, skills, timeline and budget.",
        },
        {
          num: "02",
          title: "Choose your outsourcing model",
          text: "Select the right service, team structure and delivery arrangement.",
        },
        {
          num: "03",
          title: "We assemble your team",
          text: "We source, assess and onboard the required professionals.",
        },
        {
          num: "04",
          title: "Work begins",
          text: "Your team starts delivering against the agreed scope and responsibilities.",
        },
        {
          num: "05",
          title: "Track progress",
          text: "Review milestones, performance reports and deliverables.",
        },
      ],
      eyebrow: "OUR PROCESS",
      titleWidth: 720,
      title: "From your requirements to getting work done",
      id: "how",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 4,
      layout: "grid",
      cards: [
        {
          title: "Staff Augmentation",
          plan: true,
          sub: "You manage the work",
          text: "We help you find professionals who work alongside your existing team.",
          action: {
            label: "Add Talent",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Managed Teams",
          plan: true,
          sub: "You set the goals, we run delivery",
          text: "Build an ongoing team with agreed supervision, coordination and reporting.",
          action: {
            label: "Build a Team",
            href: "/embedded-teams",
            variant: "yellow",
          },
        },
        {
          title: "Business Process Outsourcing",
          plan: true,
          sub: "Hand over a business function",
          text: "Outsource recurring operations under an agreed scope and service standards.",
          action: {
            label: "Outsource a Function",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Project Outsourcing",
          plan: true,
          sub: "Fixed-scope projects, delivered end to end",
          text: "Engage a specialist team with agreed milestones and deliverables.",
          action: {
            label: "Start a Project",
            href: "#apply",
            variant: "outline",
          },
        },
      ],
      eyebrow: "FLEXIBLE WAYS TO OUTSOURCE",
      titleWidth: 860,
      title: "Choose how you want to work with us",
      align: "center",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i127047",
          title: "Startups",
          text: "Build products and operations without assembling every department.",
        },
        {
          icon: "i5b37d4",
          title: "Growing businesses",
          text: "Increase capacity without overwhelming your existing team.",
        },
        {
          icon: "i61f0c3",
          title: "Enterprises",
          text: "Outsource selected functions, projects and specialist operations.",
        },
        {
          icon: "id58439",
          title: "AI & technology companies",
          text: "Access technical teams for AI, data and software development.",
        },
        {
          icon: "iecd9a7",
          title: "International businesses",
          text: "Build teams across Africa with suitable recruitment and workforce support.",
        },
      ],
      eyebrow: "BUILT FOR BUSINESSES OF EVERY SIZE",
      titleWidth: 720,
      title: "More capacity for your growing business",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN A STAFFING PARTNER",
      title: "What’s included",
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
            title: "Access to specialist talent",
            text: "Find professionals across AI, data, software engineering and business operations.",
          },
          {
            num: "02",
            title: "Recruitment & talent sourcing",
            text: "Get support finding, screening and onboarding relevant professionals.",
          },
          {
            num: "03",
            title: "Flexible workforce solutions",
            text: "Scale from one specialist to dedicated teams as your needs change.",
          },
          {
            num: "04",
            title: "Workforce management tools",
            text: "Manage projects, tasks, attendance, employee records and performance.",
          },
          {
            num: "05",
            title: "Practical talent pipeline",
            text: "Access eligible professionals from Ayonaire Academy and other recruitment channels.",
          },
          {
            num: "06",
            title: "Employment & payroll support",
            text: "Explore contractor management, global employment and payroll services where available.",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          icon: "i66f7a7",
          title: "More time for your business",
          text: "Focus on priorities while selected tasks and operations are handled.",
          span: 4,
        },
        {
          icon: "i24bf81",
          title: "Access to skilled professionals",
          text: "Bring relevant expertise into your business when needed.",
          span: 2,
        },
        {
          icon: "i7ad64d",
          title: "Flexible team capacity",
          text: "Adjust your workforce as business requirements change.",
          span: 2,
        },
        {
          icon: "i471246",
          title: "Better project visibility",
          text: "Track responsibilities, deadlines and deliverables.",
          span: 2,
        },
        {
          icon: "i24cfea",
          title: "Less administrative pressure",
          text: "Reduce the workload of selected staffing and operational processes.",
          span: 2,
        },
        {
          icon: "idfb441",
          title: "Clearer accountability",
          text: "Work with defined responsibilities, milestones and performance measures.",
          span: 6,
        },
      ],
      eyebrow: "THE BENEFITS",
      titleWidth: 720,
      title: "More capacity without more managers",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 4,
      layout: "grid",
      cards: [
        {
          title: "Staff Augmentation",
          plan: true,
          sub: "Role-based engagement",
          text: "Pricing depends on the professional, duration and staffing requirements.",
          action: {
            label: "Get a Quote",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Managed Workforce",
          plan: true,
          sub: "Custom team arrangements",
          text: "Pricing reflects team size, management responsibilities and ongoing support.",
          action: {
            label: "Request Team Pricing",
            href: "#apply",
            variant: "yellow",
          },
        },
        {
          title: "Business Process Outsourcing",
          plan: true,
          sub: "Scope-based pricing",
          text: "Costs depend on the function, workload and agreed service levels.",
          action: {
            label: "Request BPO Pricing",
            href: "#apply",
            variant: "outline",
          },
        },
        {
          title: "Project Outsourcing",
          plan: true,
          sub: "Project-based quotation",
          text: "Pricing is based on deliverables, complexity and the project timeline.",
          action: {
            label: "Request a Project Quote",
            href: "#apply",
            variant: "outline",
          },
        },
      ],
      eyebrow: "FLEXIBLE ENGAGEMENT OPTIONS",
      titleWidth: 860,
      title: "Outsourcing that fits your business",
      lead: ["Get a proposal based on your scope, team size, expertise and level of support."],
      align: "center",
      id: "pricing",
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about outsourcing",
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
            q: "What can I outsource through Cavaliers OS?",
            a: [
              "You can discuss business operations, customer support, administrative functions, technical projects and dedicated teams.",
            ],
          },
          {
            q: "What's the difference between outsourcing and recruitment?",
            a: [
              "Recruitment helps you hire employees. Outsourcing provides people or managed services to deliver agreed work.",
            ],
          },
          {
            q: "Can I outsource just one role?",
            a: [
              "Yes. Staff augmentation can support individual professionals working with your existing team.",
            ],
          },
          {
            q: "Who manages my outsourced team?",
            a: [
              "It depends on your arrangement. You can manage augmented staff directly or choose an agreed managed-team structure.",
            ],
          },
          {
            q: "Can Cavaliers OS manage an entire business function?",
            a: [
              "Our BPO offering is designed for recurring operations delivered under agreed service requirements.",
            ],
          },
          {
            q: "Can I outsource AI or software development projects?",
            a: [
              "Yes. Our technical outsourcing offering covers AI, data, software engineering and related projects, subject to delivery capacity.",
            ],
          },
          {
            q: "Can I scale my outsourced team?",
            a: [
              "Team changes can be discussed as your needs evolve, subject to availability and engagement terms.",
            ],
          },
          {
            q: "Can I track team performance?",
            a: [
              "Performance tracking can be included through agreed reporting and applicable workforce management tools.",
            ],
          },
          {
            q: "Do you support businesses outside Nigeria?",
            a: [
              "Our outsourcing offering is designed for African and international businesses. Delivery and employment arrangements depend on available markets.",
            ],
          },
          {
            q: "How much does outsourcing cost?",
            a: [
              "Pricing depends on the scope, duration, team size, expertise and selected service model.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      details: [
        {
          icon: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
          title: "Flexible models",
          text: "Staff augmentation, managed teams, BPO or projects.",
        },
        {
          icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
          title: "Clear delivery",
          text: "Agreed scopes, reporting and service levels.",
        },
      ],
      title: "Get an outsourcing proposal",
      lead: [
        "Tell us about the function, workload and team size. We’ll recommend an engagement model.",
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
                name: "size",
                label: "Team size",
                kind: "select",
                required: true,
                options: ["1–10", "11–50", "51–200", "201–1,000", "1,000+"],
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
          submit: "Request a Proposal",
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
      title: "Have work to outsource? Let's talk",
      lead: [
        "From one specialist to an entire business function, find the right outsourcing arrangement for your business.",
      ],
      actions: [
        {
          label: "Request a Proposal",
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
