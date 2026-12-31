import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "roles",
  template: "employer-solution",
  title: "Roles We Source For",
  description:
    "Outsource technical, creative and business roles, from individual specialists to fully managed teams.",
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
          label: "Roles We Source For",
        },
      ],
      eyebrow: "OUTSOURCING · SPECIALIST TALENT · DEDICATED TEAMS",
      title: "Roles we hire for",
      lead: "Outsource technical, creative and business roles, from individual specialists to fully managed teams.",
      actions: [
        {
          label: "Find Outsourced Talent",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Schedule a Call",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: ["AI & Technology", "Customer Support", "Marketing", "Finance", "Business Operations"],
      image: "/assets/images/photos/dev.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Categories",
          value: "10 role families",
          sub: "From AI to finance",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Team ready",
          value: "Managed squad",
          progress: 70,
        },
      ],
    },
    {
      type: "glance",
      tone: "white",
      eyebrow: "OUTSOURCING MADE SIMPLE",
      titleWidth: 720,
      title: "Choose how much help you need",
      items: [
        {
          title: "Who is it for?",
          text: "Startups, growing businesses, enterprises and international teams.",
        },
        {
          title: "What problem do we solve?",
          text: "Skill gaps, stretched teams and time-consuming workforce management.",
        },
        {
          title: "What do we provide?",
          text: "Outsourced professionals, dedicated teams and managed business functions.",
        },
        {
          title: "What can you expect?",
          text: "Additional capacity, specialist expertise and clearer delivery responsibilities.",
        },
        {
          title: "Why Cavaliers OS?",
          text: "Talent sourcing, technical specialisation and workforce management support.",
        },
        {
          title: "What's next?",
          text: "Select a role category or tell us what you need.",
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
          icon: "ic6f087",
          kicker: "01",
          title: "AI & machine learning",
          chips: [
            "AI Engineers",
            "Machine Learning Engineers",
            "Generative AI Engineers",
            "Agentic AI Engineers",
            "LLM Engineers",
            "AI Researchers",
            "AI Automation Specialists",
            "Forward Deployed AI Engineers",
          ],
          sub: "Specialist talent for intelligent products",
        },
        {
          icon: "i149ad4",
          kicker: "02",
          title: "Data & analytics",
          chips: [
            "Data Analysts",
            "Data Engineers",
            "Data Scientists",
            "BI Analysts",
            "Analytics Engineers",
            "Data Processing Specialists",
            "Data Annotation Specialists",
          ],
          sub: "Turn data into useful business outcomes",
        },
        {
          icon: "i9a792d",
          kicker: "03",
          title: "Software development",
          chips: [
            "Frontend Developers",
            "Backend Developers",
            "Full-Stack Developers",
            "Mobile Developers",
            "Software Engineers",
            "QA Engineers",
            "Software Testers",
          ],
          sub: "Build and maintain digital products",
        },
        {
          icon: "ie80c45",
          kicker: "04",
          title: "Cloud, DevOps & cybersecurity",
          chips: [
            "DevOps Engineers",
            "Cloud Engineers",
            "Infrastructure Engineers",
            "Site Reliability Engineers",
            "Cybersecurity Analysts",
            "IT Support Specialists",
          ],
          sub: "Keep your infrastructure running",
        },
        {
          icon: "icfb6f0",
          kicker: "05",
          title: "Product & design",
          chips: [
            "Product Managers",
            "UI/UX Designers",
            "Product Designers",
            "UX Researchers",
            "Graphic Designers",
            "Web Designers",
          ],
          sub: "Bring your product ideas to life",
        },
        {
          icon: "i5b37d4",
          kicker: "06",
          title: "Marketing, sales & growth",
          chips: [
            "Digital Marketers",
            "Growth Marketers",
            "SEO Specialists",
            "Social Media Managers",
            "Content Writers",
            "Sales Development Representatives",
            "Lead Generation Specialists",
          ],
          sub: "Get more support for business growth",
        },
        {
          icon: "ie41bf0",
          kicker: "07",
          title: "Customer support & success",
          chips: [
            "Customer Support Representatives",
            "Customer Success Specialists",
            "Live Chat Agents",
            "Email Support Agents",
            "Technical Support Representatives",
            "Helpdesk Specialists",
          ],
          sub: "Give customers the attention they need",
        },
        {
          icon: "i24cfea",
          kicker: "08",
          title: "Business & administration",
          chips: [
            "Virtual Assistants",
            "Executive Assistants",
            "Administrative Assistants",
            "Data Entry Specialists",
            "Research Assistants",
            "Operations Coordinators",
          ],
          sub: "Keep daily operations moving",
        },
        {
          icon: "ibb9987",
          kicker: "09",
          title: "Finance & accounting",
          chips: [
            "Bookkeepers",
            "Accountants",
            "Accounts Payable Specialists",
            "Accounts Receivable Specialists",
            "Payroll Administrators",
            "Financial Analysts",
          ],
          sub: "Get support for financial operations",
        },
        {
          icon: "i893406",
          kicker: "10",
          title: "Project & workforce operations",
          chips: [
            "Project Managers",
            "Project Coordinators",
            "Operations Managers",
            "HR Administrators",
            "Recruitment Coordinators",
            "Workforce Coordinators",
          ],
          sub: "Keep people, projects and processes organised",
        },
      ],
      eyebrow: "OUR TALENT CATEGORIES",
      titleWidth: 720,
      title: "From AI engineers to business support teams",
      lead: ["Find professionals across technical, operational and creative functions."],
    },
    {
      type: "cards",
      backdrop: true,
      tone: "white",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i7595b6",
          kicker: "01",
          title: "Staff augmentation",
          sub: "Extra professionals for your existing team",
          text: "Add specialists who work under your management.",
        },
        {
          icon: "i893406",
          kicker: "02",
          title: "Managed teams",
          sub: "Build a team with management support",
          text: "Get dedicated professionals with agreed coordination and reporting.",
        },
        {
          icon: "i24bf81",
          kicker: "03",
          title: "Business process outsourcing",
          sub: "Hand over a recurring business function",
          text: "Outsource customer support, administration and back-office operations.",
        },
        {
          icon: "i7ad64d",
          kicker: "04",
          title: "Project outsourcing",
          sub: "Get a defined project delivered",
          text: "Engage specialist teams for agreed scopes and deliverables.",
        },
      ],
      eyebrow: "WAYS TO WORK WITH US",
      titleWidth: 720,
      title: "Hire one person, a team or a whole function",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Tell us what you need",
          text: "Share the role, skills, workload, timeline and budget.",
        },
        {
          num: "02",
          title: "Choose your engagement model",
          text: "Select staff augmentation, managed teams or project outsourcing.",
        },
        {
          num: "03",
          title: "We source & assess talent",
          text: "We identify professionals against your requirements.",
        },
        {
          num: "04",
          title: "Onboard & begin work",
          text: "The selected team starts under the agreed arrangement.",
        },
        {
          num: "05",
          title: "Monitor performance",
          text: "Track progress, responsibilities and agreed deliverables.",
        },
      ],
      eyebrow: "OUR PROCESS",
      titleWidth: 720,
      title: "How a role goes from brief to hire",
      id: "how",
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
          text: "Access technical and operational skills without building every department.",
        },
        {
          icon: "i5b37d4",
          title: "Growing businesses",
          text: "Add capacity across customer support, sales, marketing and operations.",
        },
        {
          icon: "i61f0c3",
          title: "Enterprises",
          text: "Outsource selected departments, specialist roles and recurring workflows.",
        },
        {
          icon: "id58439",
          title: "AI & technology companies",
          text: "Build additional capacity across AI, engineering, data and product development.",
        },
        {
          icon: "iecd9a7",
          title: "International businesses",
          text: "Access professionals and teams across African talent markets.",
        },
      ],
      eyebrow: "BUILT FOR BUSINESSES OF EVERY SIZE",
      titleWidth: 720,
      title: "Get the support your business needs",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN OUTSOURCED TALENT",
      title: "How we support your team",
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
            text: "Access professionals across AI, technology, business and operations.",
          },
          {
            num: "02",
            title: "Recruitment & screening",
            text: "Get support sourcing and assessing professionals for specific roles.",
          },
          {
            num: "03",
            title: "Flexible team arrangements",
            text: "Choose individual specialists, dedicated teams or managed functions.",
          },
          {
            num: "04",
            title: "Talent development pipeline",
            text: "Discover eligible Ayonaire Academy professionals alongside other talent sources.",
          },
          {
            num: "05",
            title: "Workforce management",
            text: "Organise tasks, attendance, performance and project delivery.",
          },
          {
            num: "06",
            title: "Employment & payroll support",
            text: "Explore suitable employment and payroll arrangements where available.",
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
          icon: "ia1aaca",
          title: "Specialist expertise",
          text: "Access skills your organisation needs without recruiting every role permanently.",
          span: 4,
        },
        {
          icon: "i471246",
          title: "Flexible staffing",
          text: "Adjust team capacity as business requirements change.",
          span: 2,
        },
        {
          icon: "i66f7a7",
          title: "More time for priorities",
          text: "Keep internal teams focused on their most important responsibilities.",
          span: 2,
        },
        {
          icon: "id89e2e",
          title: "Defined responsibilities",
          text: "Work with clear scopes, roles and delivery expectations.",
          span: 2,
        },
        {
          icon: "i24bf81",
          title: "Better work visibility",
          text: "Monitor tasks, milestones and agreed performance measures.",
          span: 2,
        },
        {
          icon: "i7b79ad",
          title: "Workforce support",
          text: "Reduce selected recruitment, coordination and administrative responsibilities.",
          span: 6,
        },
      ],
      eyebrow: "THE BENEFITS",
      titleWidth: 720,
      title: "Add capacity without stretching your team",
    },
    {
      type: "split",
      tone: "cream",
      title: "Questions about outsourced roles",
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
            q: "What roles can I outsource through Cavaliers OS?",
            a: [
              "We cover AI, data, software engineering, design, marketing, customer support, finance and business operations.",
            ],
          },
          {
            q: "Can I outsource just one professional?",
            a: [
              "Yes. Staff augmentation can support individual professionals working with your team.",
            ],
          },
          {
            q: "Can I outsource an entire department?",
            a: [
              "Managed teams and BPO arrangements can support defined business functions, subject to scope and capacity.",
            ],
          },
          {
            q: "Who manages the outsourced professionals?",
            a: [
              "You manage augmented staff directly. Managed-team arrangements include agreed supervision and coordination.",
            ],
          },
          {
            q: "Can I outsource AI or software development?",
            a: [
              "Yes. Technical outsourcing covers relevant AI, data and software engineering requirements, subject to delivery capacity.",
            ],
          },
          {
            q: "Can I work with outsourced professionals remotely?",
            a: [
              "Yes. Remote working arrangements can be discussed based on the role and engagement requirements.",
            ],
          },
          {
            q: "Can I increase my team later?",
            a: ["Team changes are subject to staffing availability and agreed engagement terms."],
          },
          {
            q: "How much does outsourcing cost?",
            a: [
              "Pricing depends on the role, expertise, team size, duration and management responsibilities.",
            ],
          },
          {
            q: "How do I choose the right outsourcing model?",
            a: [
              "Share your requirements and we'll discuss whether staff augmentation, managed teams, BPO or project outsourcing is most appropriate.",
            ],
          },
          {
            q: "What if I don't see the role I need?",
            a: [
              "Submit your requirements. We can review specialist or custom outsourcing requests.",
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
          icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
          title: "Staff augmentation",
          text: "Specialists who work under your management.",
        },
        {
          icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
          title: "Managed teams",
          text: "Dedicated professionals with coordination and reporting.",
        },
      ],
      title: "Don’t see the role you need?",
      lead: [
        "One professional, a specialist team or an entire business function. Tell us what you need.",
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
          submit: "Request Outsourced Talent",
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
      title: "Don't see the role you need? Let's talk",
      lead: [
        "One professional, a specialist team or an entire business function. Tell us what you need.",
      ],
      actions: [
        {
          label: "Request Outsourced Talent",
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
