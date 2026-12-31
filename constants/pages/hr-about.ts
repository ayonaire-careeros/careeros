import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-about",
  template: "hr-feature",
  title: "About Cavaliers OS WORK",
  description:
    "We're building a better way for businesses to manage their people, payroll, performance and everyday workforce operations.",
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
          label: "Workforce Management",
          href: "/hr",
        },
        {
          label: "About Cavaliers OS WORK",
        },
      ],
      eyebrow: "ABOUT CAVALIERS OS WORK",
      title: "Making work simpler for businesses and better for employees",
      lead: "We're building a better way for businesses to manage their people, payroll, performance and everyday workforce operations.",
      actions: [
        {
          label: "Explore Our Solutions",
          href: "/hr",
          variant: "green",
        },
        {
          label: "Contact Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/case.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Cavaliers OS WORK",
          value: "People · Payroll · Projects",
          sub: "One connected platform",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Workforce",
          value: "Organised",
          progress: 84,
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
          icon: "i893406",
          title: "Simpler people management",
          tint: true,
          text: "Keep employee records, requests and HR processes organised.",
        },
        {
          icon: "i0177c0",
          title: "Better workforce operations",
          tint: true,
          text: "Manage attendance, payroll, tasks and employee performance.",
        },
        {
          icon: "id89e2e",
          title: "A better employee experience",
          tint: true,
          text: "Give employees access to the information and tools they need.",
        },
      ],
      eyebrow: "WHO WE ARE",
      titleWidth: 900,
      title: "Why we built Cavaliers OS WORK",
      leadWidth: 720,
      lead: [
        "We help businesses manage their people, payroll, performance and everyday workforce operations from one platform.",
      ],
      align: "center",
    },
    {
      type: "mission",
      tone: "white",
      eyebrow: "OUR MISSION",
      title: "Making work easier for everyone",
      text: "Our mission is to simplify workforce management so businesses can focus on growth and employees can do their best work.",
      image: "/assets/images/photos/process.jpg",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i24cfea",
          title: "People deserve better work experiences",
          tint: true,
          text: "Employees should have the support and tools they need to thrive.",
        },
        {
          icon: "ic2e545",
          title: "Managing people should be simple",
          tint: true,
          text: "HR processes shouldn't slow down the people they're meant to support.",
        },
        {
          icon: "i893406",
          title: "Great teams need clear direction",
          tint: true,
          text: "Employees perform better when responsibilities and expectations are clear.",
        },
        {
          icon: "id89e2e",
          title: "Businesses need room to grow",
          tint: true,
          text: "Workforce systems should support growth without adding unnecessary complexity.",
        },
        {
          icon: "iecd9a7",
          title: "Trust matters",
          tint: true,
          text: "Employee information and business records deserve responsible management.",
        },
      ],
      eyebrow: "WHAT WE BELIEVE",
      titleWidth: 720,
      title: "Good work starts with the right support",
      lead: [
        "We believe technology should make managing people easier, improve the employee experience and help businesses work more effectively.",
      ],
    },
    {
      type: "productTabs",
      tone: "white",
      eyebrow: "WHAT WE DO",
      titleWidth: 900,
      title: "HR, payroll and projects in one system",
      leadWidth: 720,
      lead: [
        "From everyday HR administration to payroll and performance, Cavaliers OS WORK brings the tools businesses need into one workforce management platform.",
      ],
      align: "center",
      panes: [
        {
          tab: "HR",
          num: "01 · HR",
          title: "Keep your people operations organised",
          text: "Employee records, lifecycle and everyday HR services.",
          app: {
            title: "Cavaliers OS / HR",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Employees",
                      value: "248",
                      delta: "+6",
                    },
                    {
                      label: "Departments",
                      value: "9",
                      delta: "",
                    },
                    {
                      label: "Open requests",
                      value: "12",
                      delta: "",
                    },
                  ],
                },
                {
                  kind: "list",
                  rows: [
                    {
                      initials: "AO",
                      color: "#0B5224",
                      title: "Ada Okafor",
                      sub: "Design · Product Designer",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                    {
                      initials: "TB",
                      color: "#55834C",
                      title: "Tunde Bello",
                      sub: "Product · Product Manager",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                    {
                      initials: "ZM",
                      color: "#C88D14",
                      title: "Zainab Musa",
                      sub: "Engineering · Backend Engineer",
                      pill: {
                        text: "On Leave",
                        tone: "n",
                      },
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "HRIS & Employee Management",
              text: "Manage employee records, departments, documents and employment information.",
            },
            {
              title: "Time, Attendance & Leave",
              text: "Keep working hours, schedules and time-off requests organised.",
            },
            {
              title: "Employee Self-Service & HR Workspaces",
              text: "Give employees, managers and HR teams access to relevant services.",
            },
          ],
          action: {
            label: "Explore HR Management",
            href: "/hr-employee",
            variant: "green",
          },
        },
        {
          tab: "Payroll",
          num: "02 · Payroll",
          title: "Pay your people with confidence",
          text: "Salaries, allowances, deductions and payroll workflows.",
          app: {
            title: "Cavaliers OS / Payroll",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Gross pay",
                      value: "₦48.2m",
                      delta: "",
                    },
                    {
                      label: "Deductions",
                      value: "₦6.1m",
                      delta: "",
                    },
                    {
                      label: "Net payroll",
                      value: "₦42.1m",
                      delta: "",
                    },
                  ],
                },
                {
                  kind: "stages",
                  steps: [
                    {
                      label: "Prepared",
                      state: "done",
                    },
                    {
                      label: "Reviewed",
                      state: "done",
                    },
                    {
                      label: "Approved",
                      state: "on",
                    },
                    {
                      label: "Paid",
                      state: "todo",
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Payroll & Compensation",
              text: "Manage salaries, allowances, deductions and payroll workflows.",
            },
          ],
          action: {
            label: "Explore Payroll",
            href: "/hr-payroll",
            variant: "green",
          },
        },
        {
          tab: "Projects",
          num: "03 · Projects",
          title: "Plan and deliver work together",
          text: "Projects, tasks and team progress.",
          app: {
            title: "Cavaliers OS / Projects",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "list",
                  rows: [
                    {
                      initials: "AO",
                      color: "#0B5224",
                      title: "Ada Okafor",
                      sub: "Design · Product Designer",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                    {
                      initials: "TB",
                      color: "#55834C",
                      title: "Tunde Bello",
                      sub: "Product · Product Manager",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                    {
                      initials: "ZM",
                      color: "#C88D14",
                      title: "Zainab Musa",
                      sub: "Engineering · Backend Engineer",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                    {
                      initials: "DE",
                      color: "#2F5F2C",
                      title: "David Eze",
                      sub: "People · HR Generalist",
                      pill: {
                        text: "Active",
                        tone: "g",
                      },
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Project & Task Management",
              text: "Plan work, assign responsibilities and follow project progress.",
            },
          ],
          action: {
            label: "Explore Project Management",
            href: "/hr-projects",
            variant: "green",
          },
        },
        {
          tab: "Performance",
          num: "04 · Performance",
          title: "Help your people grow",
          text: "Goals, reviews, feedback and development.",
          app: {
            title: "Cavaliers OS / Performance",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Goals on track",
                      value: "78%",
                      delta: "",
                    },
                    {
                      label: "Reviews due",
                      value: "14",
                      delta: "",
                    },
                    {
                      label: "Feedback this month",
                      value: "96",
                      delta: "",
                    },
                  ],
                },
                {
                  kind: "bars",
                  items: [
                    {
                      label: "Q3 revenue goal",
                      value: "72%",
                      percent: 72,
                    },
                    {
                      label: "Customer NPS",
                      value: "58%",
                      percent: 58,
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Employee Performance & Goals",
              text: "Manage goals, reviews, feedback and employee development.",
            },
          ],
          action: {
            label: "Explore Performance",
            href: "/hr-performance",
            variant: "green",
          },
        },
        {
          tab: "Global Workforce",
          num: "05 · Global Workforce",
          title: "Manage teams across borders",
          text: "International payroll and statutory processes.",
          app: {
            title: "Cavaliers OS / Global Workforce",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Gross pay",
                      value: "₦48.2m",
                      delta: "",
                    },
                    {
                      label: "Deductions",
                      value: "₦6.1m",
                      delta: "",
                    },
                    {
                      label: "Net payroll",
                      value: "₦42.1m",
                      delta: "",
                    },
                  ],
                },
                {
                  kind: "stages",
                  steps: [
                    {
                      label: "Prepared",
                      state: "done",
                    },
                    {
                      label: "Reviewed",
                      state: "done",
                    },
                    {
                      label: "Approved",
                      state: "on",
                    },
                    {
                      label: "Paid",
                      state: "todo",
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Global Payroll & Workforce Compliance",
              text: "Support international payroll requirements and relevant statutory processes.",
            },
          ],
          action: {
            label: "Explore Global Payroll",
            href: "/hr-compliance",
            variant: "green",
          },
        },
      ],
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "WHY BUSINESSES CHOOSE CAVALIERS OS",
      title: "Built around the way your business works",
      lead: [
        "Managing a workforce involves more than maintaining employee records. Businesses need reliable processes, better visibility and tools that work together.",
      ],
      actions: [
        {
          label: "Explore Our Platform",
          href: "/hr",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "One connected platform",
            text: "Bring HR, payroll, projects and performance into the same workspace.",
          },
          {
            num: "02",
            title: "Less administrative work",
            text: "Reduce repetitive tasks, paperwork and disconnected processes.",
          },
          {
            num: "03",
            title: "Better workforce visibility",
            text: "Keep employee information, requests and work activities organised.",
          },
          {
            num: "04",
            title: "Flexible workforce solutions",
            text: "Choose the products that fit your business needs.",
          },
          {
            num: "05",
            title: "Support for growing teams",
            text: "Explore solutions for different workforce sizes and operational requirements.",
          },
        ],
      },
    },
    {
      type: "cards",
      footer: { action: { label: "Find Your Solution", href: "/hr", variant: "outline" } },
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i127047",
          title: "Startups & small businesses",
          tint: true,
          text: "Organise employee records and everyday people operations.",
        },
        {
          icon: "i5b37d4",
          title: "Growing companies",
          tint: true,
          text: "Manage payroll, attendance, approvals and team responsibilities.",
        },
        {
          icon: "i61f0c3",
          title: "Large organisations",
          tint: true,
          text: "Coordinate HR processes, departments, performance and workforce information.",
        },
        {
          icon: "i893406",
          title: "HR & people teams",
          tint: true,
          text: "Reduce repetitive administration and improve employee support.",
        },
        {
          icon: "ia1aaca",
          title: "Managers & business leaders",
          tint: true,
          text: "Gain better visibility into people, projects and performance.",
        },
        {
          icon: "iecd9a7",
          title: "Distributed & global teams",
          tint: true,
          text: "Explore solutions for managing workforce operations across locations.",
        },
      ],
      eyebrow: "WHO WE SERVE",
      titleWidth: 720,
      title: "For businesses that want work to run better",
      lead: [
        "Whether you're managing a growing team or coordinating operations across departments, Cavaliers OS WORK is designed around your workforce needs.",
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "THE PEOPLE BEHIND THE PLATFORM",
      titleWidth: 900,
      title: "A team that understands the work behind every business",
      leadWidth: 760,
      lead: [
        "Cavaliers OS WORK is being built by people focused on solving practical workforce challenges through technology, product development and business expertise.",
        "Our goal is to create software that makes everyday work easier for the people who use it.",
      ],
      actions: [
        {
          label: "Meet Our Team",
          href: "/about",
          variant: "outline",
        },
      ],
    },
    {
      type: "cta",
      title: "Make managing your workforce easier",
      lead: [
        "Spend less time on administrative work and give your people better tools to do their jobs.",
      ],
      actions: [
        {
          label: "Explore Workforce Solutions",
          href: "/hr",
          variant: "yellow",
        },
        {
          label: "Contact Sales",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
