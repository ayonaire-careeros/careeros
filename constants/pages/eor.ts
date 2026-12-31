import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "eor",
  template: "employer-solution",
  title: "Employer of Record & Outsourcing",
  description:
    "Employ international talent with support for local contracts, payroll, benefits and employment compliance.",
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
        },
      ],
      eyebrow: "EMPLOYER OF RECORD · GLOBAL EMPLOYMENT · COMPLIANCE",
      title: "Hire in another country without opening a local entity",
      lead: "Employ international talent with support for local contracts, payroll, benefits and employment compliance.",
      actions: [
        {
          label: "Hire Internationally",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Request an EOR Quote",
          href: "#apply",
          variant: "outline",
        },
      ],
      chips: ["Global Employment", "Local Compliance", "Payroll", "Employee Benefits"],
      image: "/assets/images/people/sol-emp.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Countries",
          value: "Nigeria · Kenya · Ghana",
          sub: "Subject to confirmation",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Onboarding",
          value: "Contract signed",
          progress: 80,
        },
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "GLOBAL EMPLOYMENT MADE SIMPLER",
      titleWidth: 940,
      title: "You choose the person, we handle the employment",
      leadWidth: 760,
      lead: [
        "An Employer of Record (EOR) legally employs professionals on your behalf in countries where you don't have a local entity.",
        "You manage the work. The EOR handles the agreed employment and administrative responsibilities.",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          num: "01",
          title: "No local entity",
          tint: true,
          text: "Hire internationally without establishing a company in every market.",
        },
        {
          num: "02",
          title: "Different employment laws",
          tint: true,
          text: "Navigate country-specific contracts, benefits and employment requirements.",
        },
        {
          num: "03",
          title: "Complicated payroll",
          tint: true,
          text: "Manage salaries, deductions and payments across different markets.",
        },
        {
          num: "04",
          title: "Slow market expansion",
          tint: true,
          text: "Reduce the need for lengthy company registration before hiring.",
        },
        {
          num: "05",
          title: "Employment compliance",
          tint: true,
          text: "Address local employment obligations and statutory requirements.",
        },
        {
          num: "06",
          title: "Workforce administration",
          tint: true,
          text: "Simplify employee onboarding, documentation and ongoing HR processes.",
        },
      ],
      eyebrow: "THE CHALLENGE",
      titleWidth: 720,
      title: "Hiring internationally shouldn't be complicated",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i24cfea",
          kicker: "01",
          title: "Local employment contracts",
          sub: "Employment agreements that meet local requirements",
          text: "Prepare and administer contracts aligned with applicable employment laws.",
        },
        {
          icon: "ibb9987",
          kicker: "02",
          title: "Global payroll",
          sub: "Pay your international employees",
          text: "Manage salary processing, payroll records and applicable deductions.",
        },
        {
          icon: "ic8c78e",
          kicker: "03",
          title: "Tax & statutory compliance",
          sub: "Stay on top of local obligations",
          text: "Support payroll taxes, statutory contributions and required remittances.",
        },
        {
          icon: "i44f264",
          kicker: "04",
          title: "Employee benefits",
          sub: "Benefits aligned with local requirements",
          text: "Administer statutory benefits and agreed employee benefit arrangements.",
        },
        {
          icon: "iedfb2b",
          kicker: "05",
          title: "Employee onboarding",
          sub: "Get your new hires ready to work",
          text: "Coordinate contracts, employment documents and payroll setup.",
        },
        {
          icon: "i0177c0",
          kicker: "06",
          title: "HR administration",
          sub: "Less paperwork for your team",
          text: "Manage employee records, documentation and agreed HR processes.",
        },
        {
          icon: "i63371a",
          kicker: "07",
          title: "Contractor-to-employee transition",
          sub: "Move eligible contractors into employment",
          text: "Explore suitable employment arrangements for existing contractors.",
        },
        {
          icon: "ic2e545",
          kicker: "08",
          title: "Employee offboarding",
          sub: "Manage employment exits properly",
          text: "Support notice requirements, final payments and relevant documentation.",
        },
      ],
      eyebrow: "WHAT WE HANDLE",
      titleWidth: 720,
      title: "What we handle as your employer of record",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Tell us where you're hiring",
          text: "Share the country, role, salary and employment requirements.",
        },
        {
          num: "02",
          title: "Get an employment proposal",
          text: "Review the available arrangement, costs and local obligations.",
        },
        {
          num: "03",
          title: "We arrange employment",
          text: "An authorised EOR provider handles contracts, payroll setup and onboarding.",
        },
        {
          num: "04",
          title: "Your employee starts work",
          text: "Manage your employee's work while the EOR administers agreed employment responsibilities.",
        },
      ],
      eyebrow: "OUR EOR PROCESS",
      titleWidth: 720,
      title: "From hiring plans to international employment",
      id: "how",
    },
    {
      type: "table",
      tone: "white",
      eyebrow: "CHOOSE THE RIGHT EMPLOYMENT MODEL",
      titleWidth: 720,
      title: "Your own local entity or an employer of record",
      head: ["What You Need", "Your Own Local Entity", "Employer of Record"],
      rows: [
        ["Local Company", "Establish your own", "Use an authorised EOR"],
        ["Employment Contracts", "Manage internally", "EOR administers"],
        ["Local Payroll", "Set up and process", "EOR handles"],
        ["Statutory Compliance", "Manage obligations", "EOR handles agreed obligations"],
        ["Employee Benefits", "Administer internally", "EOR administers"],
        ["Daily Work Management", "Your business", "Your business"],
        ["HR Administration", "Your HR team", "EOR provides agreed support"],
      ],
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
          title: "African markets",
          text: "Nigeria · Ghana · Kenya · South Africa · Rwanda · Egypt",
        },
        {
          icon: "iecd9a7",
          title: "International markets",
          text: "Discuss employment needs in other countries based on available EOR coverage.",
        },
      ],
      eyebrow: "GLOBAL EMPLOYMENT",
      titleWidth: 720,
      title: "Build your team beyond borders",
      lead: ["Explore employment arrangements across supported African and international markets."],
    },
    {
      type: "note",
      inside: true,
      plain: "left",
      text: "Country availability is subject to confirmation.",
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
          text: "Hire your first international employees without immediately establishing local operations.",
          span: 4,
        },
        {
          icon: "i5b37d4",
          title: "Growing businesses",
          text: "Expand into new markets with employment and payroll support.",
          span: 2,
        },
        {
          icon: "i61f0c3",
          title: "Enterprises",
          text: "Manage international employment requirements across supported countries.",
          span: 2,
        },
        {
          icon: "id58439",
          title: "AI & technology companies",
          text: "Employ AI engineers, developers, data specialists and technical professionals.",
          span: 2,
        },
        {
          icon: "i98fa9b",
          title: "Remote-first companies",
          text: "Build distributed teams while addressing local employment requirements.",
          span: 2,
        },
      ],
      eyebrow: "BUILT FOR BUSINESSES GROWING GLOBALLY",
      titleWidth: 720,
      title: "Grow your team without extra admin",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN AN EOR SERVICE",
      title: "Hiring, employment and HR tools together",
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
            title: "Talent search & recruitment",
            text: "Find skilled professionals before arranging their employment.",
          },
          {
            num: "02",
            title: "Specialist AI & tech talent",
            text: "Recruit AI engineers, developers, data professionals and technical specialists.",
          },
          {
            num: "03",
            title: "Global employment support",
            text: "Explore EOR, payroll and local employment administration through supported arrangements.",
          },
          {
            num: "04",
            title: "Workforce management",
            text: "Organise employee records, onboarding, attendance and leave.",
          },
          {
            num: "05",
            title: "Performance management",
            text: "Track employee goals, KPIs and performance reviews.",
          },
          {
            num: "06",
            title: "Project & task management",
            text: "Assign work, manage deadlines and monitor team progress.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      eyebrow: "GLOBAL EMPLOYMENT COSTS",
      title: "Know what it costs before you hire",
      lead: [
        "Get an employment cost estimate based on the country, salary, benefits and applicable service fees.",
      ],
      actions: [
        {
          label: "Get an estimate",
          href: "#apply",
          variant: "green",
        },
      ],
      side: {
        kind: "checklist",
        title: "What it may include",
        items: [
          "Employee Gross Salary",
          "Employer Statutory Contributions",
          "Employee Benefits",
          "Payroll Administration",
          "EOR Service Fees",
          "Country-Specific Charges",
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      title: "Questions about Employer of Record",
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
            q: "What does an Employer of Record do?",
            a: [
              "An EOR legally employs workers on behalf of another company and handles agreed contracts, payroll, benefits and compliance.",
            ],
          },
          {
            q: "Do I need a local company to hire internationally?",
            a: [
              "An EOR may allow you to hire without establishing a local entity, subject to country-specific requirements.",
            ],
          },
          {
            q: "Who manages the employee's daily work?",
            a: [
              "Your business manages daily responsibilities and performance. The EOR handles its agreed employment obligations.",
            ],
          },
          {
            q: "Can Cavaliers OS help us find international talent?",
            a: [
              "Yes. Our Talent Search & Recruitment service supports hiring across relevant professional categories and markets.",
            ],
          },
          {
            q: "Can I use EOR for someone I've already hired?",
            a: [
              "EOR arrangements may support eligible existing hires, subject to local requirements and service availability.",
            ],
          },
          {
            q: "Can I employ contractors through EOR?",
            a: [
              "EOR is generally intended for employees. Contractor management and conversion arrangements are separate services.",
            ],
          },
          {
            q: "Which countries are supported?",
            a: [
              "Availability depends on active EOR arrangements. Contact us to confirm your preferred country.",
            ],
          },
          {
            q: "How much does EOR cost?",
            a: [
              "Pricing depends on the country, salary, benefits, statutory obligations and service fees.",
            ],
          },
          {
            q: "How long does onboarding take?",
            a: ["Timelines vary by country, documentation and employment requirements."],
          },
          {
            q: "Can I manage employees through Cavaliers OS?",
            a: [
              "Yes. Our workforce solutions include employee management, performance tracking, attendance and project management, subject to product availability.",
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
          icon: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
          title: "Local contracts",
          text: "Compliant employment agreements in each market.",
        },
        {
          icon: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
          title: "Payroll & benefits",
          text: "Salaries, statutory contributions and benefits handled.",
        },
      ],
      title: "Request an EOR quote",
      lead: [
        "Tell us where you’re hiring and we’ll come back with an employment proposal and cost estimate.",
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
                name: "country",
                label: "Country",
                kind: "text",
                placeholder: "e.g. Nigeria",
                required: true,
              },
            ],
            [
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
          submit: "Get an EOR Quote",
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
      title: "Your next hire could be anywhere",
      lead: [
        "Build your international team with support for local employment, payroll and compliance.",
      ],
      actions: [
        {
          label: "Get an EOR Quote",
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
