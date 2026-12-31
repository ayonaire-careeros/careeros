import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr",
  template: "employer-solution",
  title: "Workforce Management",
  description:
    "Simplify HR, payroll, attendance, projects, tasks and performance with connected workforce management software built for modern businesses.",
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
        },
      ],
      eyebrow: "WORKFORCE MANAGEMENT SOFTWARE",
      title: "HR software for growing African teams",
      lead: "Simplify HR, payroll, attendance, projects, tasks and performance with connected workforce management software built for modern businesses.",
      actions: [
        {
          label: "Explore Solutions",
          href: "#features",
          variant: "green",
        },
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "outline",
        },
      ],
      mock: {
        title: "Cavaliers OS / Workforce Management",
        flat: false,
        badge: "Demo data",
        tabs: ["People", "Projects", "Performance", "Payroll"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Employees",
                  value: "248",
                  delta: "+6 this month",
                },
                {
                  label: "On leave today",
                  value: "7",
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
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product · Product Manager",
                  pill: {
                    text: "Present",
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
          [
            {
              kind: "board",
              columns: [
                {
                  title: "To Do",
                  count: "2",
                  cards: [
                    {
                      title: "Draft Q3 hiring plan",
                      avatar: {
                        initials: "TB",
                        color: "#55834C",
                      },
                      pill: {
                        text: "High",
                        tone: "r",
                      },
                      date: "Jul 12",
                    },
                    {
                      title: "Update leave policy",
                      avatar: {
                        initials: "DE",
                        color: "#2F5F2C",
                      },
                      pill: {
                        text: "Low",
                        tone: "n",
                      },
                      date: "Jul 18",
                    },
                  ],
                },
                {
                  title: "In Progress",
                  count: "2",
                  cards: [
                    {
                      title: "Payroll integration",
                      avatar: {
                        initials: "ZM",
                        color: "#C88D14",
                      },
                      pill: {
                        text: "High",
                        tone: "r",
                      },
                      date: "Jul 10",
                    },
                    {
                      title: "Onboarding checklist",
                      avatar: {
                        initials: "AO",
                        color: "#0B5224",
                      },
                      pill: {
                        text: "Medium",
                        tone: "y",
                      },
                      date: "Jul 14",
                    },
                  ],
                },
                {
                  title: "Done",
                  count: "1",
                  cards: [
                    {
                      title: "Org chart refresh",
                      avatar: {
                        initials: "AN",
                        color: "#1D6B37",
                      },
                      pill: {
                        text: "Medium",
                        tone: "y",
                      },
                      date: "Jul 02",
                    },
                  ],
                },
              ],
            },
          ],
          [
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
                {
                  label: "Hiring plan",
                  value: "81%",
                  percent: 81,
                },
              ],
            },
          ],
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
                  label: "Net pay",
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
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          title: "Manage people",
          tint: true,
          text: "Employee records, attendance, leave and everyday HR in one place.",
        },
        {
          icon: "i7ad64d",
          title: "Organise work",
          tint: true,
          text: "Projects, tasks and deadlines your teams can follow.",
        },
        {
          icon: "i7595b6",
          title: "Track performance",
          tint: true,
          text: "Goals, reviews and development connected to the work.",
        },
      ],
      eyebrow: "ONE PLATFORM. LESS ADMIN. BETTER TEAMWORK.",
      titleWidth: 900,
      title: "Everything your business needs to manage people and work",
      leadWidth: 720,
      lead: [
        "From employee records to project delivery, keep your teams, operations and business priorities connected.",
      ],
      align: "center",
    },
    {
      type: "productTabs",
      id: "features",
      tone: "white",
      eyebrow: "EXPLORE OUR WORKFORCE SOLUTIONS",
      titleWidth: 900,
      title: "What’s in the HR platform",
      leadWidth: 720,
      lead: [
        "Explore the tools that help you manage employees, organise work and run everyday operations.",
      ],
      align: "center",
      panes: [
        {
          tab: "HR & People",
          num: "01 · HR & People",
          title: "Employee records and everyday HR",
          text: "Organise employee information, attendance, leave and HR processes in one workspace.",
          app: {
            title: "Cavaliers OS / HR & People",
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
              text: "Employee records, departments, roles and documents.",
            },
            {
              title: "Onboarding & Offboarding",
              text: "New-hire activities, employee transitions and exits.",
            },
            {
              title: "Time & Attendance",
              text: "Working hours, shifts and attendance records.",
            },
            {
              title: "Leave & Absence Management",
              text: "Time-off requests, balances and approvals.",
            },
            {
              title: "HR Workflows & Automation",
              text: "Requests, approvals and routine HR processes.",
            },
            {
              title: "Employee Self-Service",
              text: "Personal records, requests and employee information.",
            },
            {
              title: "HR & Manager Workspace",
              text: "Team oversight, employee requests and HR administration.",
            },
          ],
          action: {
            label: "Explore HR Management",
            href: "/hr-employee",
            variant: "green",
          },
        },
        {
          tab: "Projects & Tasks",
          num: "02 · Projects & Tasks",
          title: "Projects, tasks and deadlines",
          text: "Organise projects, assign responsibilities and track team progress in one workspace.",
          app: {
            title: "Cavaliers OS / Projects & Tasks",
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
              title: "Project Management",
              text: "Project plans, timelines, milestones and deliverables.",
            },
            {
              title: "Task Management",
              text: "Task assignments, priorities, owners and deadlines.",
            },
            {
              title: "Team Collaboration",
              text: "Shared workspaces, updates and project discussions.",
            },
            {
              title: "Time Tracking & Timesheets",
              text: "Work hours, project time and timesheet approvals.",
            },
          ],
          action: {
            label: "Explore Project & Task Management",
            href: "/hr-projects",
            variant: "green",
          },
        },
        {
          tab: "Performance & Growth",
          num: "03 · Performance & Growth",
          title: "Goals, reviews and feedback",
          text: "Connect business goals with employee performance, feedback and development.",
          app: {
            title: "Cavaliers OS / Performance & Growth",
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
              title: "Performance Management",
              text: "Employee performance and development tracking.",
            },
            {
              title: "Goals, KPIs & OKRs",
              text: "Objectives, targets and measurable outcomes.",
            },
            {
              title: "Performance Reviews & Feedback",
              text: "Appraisals, feedback and manager check-ins.",
            },
            {
              title: "Employee Learning & Development",
              text: "Learning plans, skills and career development.",
            },
          ],
          action: {
            label: "Explore Performance Management",
            href: "/hr-performance",
            variant: "green",
          },
        },
        {
          tab: "Payroll & Operations",
          num: "04 · Payroll & Operations",
          title: "Manage payroll, payments & people operations",
          text: "Bring compensation, benefits and workforce administration into a more organised workflow.",
          app: {
            title: "Cavaliers OS / Payroll & Operations",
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
              text: "Salary processing, deductions, allowances and payslips.",
            },
            {
              title: "Global Payroll & International Payments",
              text: "Cross-border workforce payment coordination.",
            },
            {
              title: "Statutory Compliance & Remittances",
              text: "Applicable payroll deductions and statutory processes.",
            },
            {
              title: "Employee Benefits & Financial Wellness",
              text: "Employee benefits and financial support programmes.",
            },
            {
              title: "Workforce Analytics",
              text: "Workforce reporting and operational insights.",
            },
          ],
          action: {
            label: "Explore Payroll Solutions",
            href: "/hr-payroll",
            variant: "green",
          },
        },
      ],
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "PEOPLE MANAGEMENT",
      chips: ["Employee Records", "Onboarding", "Attendance", "Leave", "Approvals"],
      titleWidth: 600,
      title: "From their first day to every milestone after",
      lead: [
        "Make employee administration easier with connected records, onboarding, attendance and HR requests.",
      ],
      actions: [
        {
          label: "Explore Employee Management",
          href: "/hr-employee",
          variant: "green",
        },
      ],
      features: [],
      columns: 1,
      flip: false,
      app: {
        title: "Cavaliers OS / People Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Profile", "Attendance", "Leave"],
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
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Annual",
                  value: "15",
                  delta: "",
                },
                {
                  label: "Used",
                  value: "5",
                  delta: "",
                },
                {
                  label: "Remaining",
                  value: "10",
                  delta: "",
                },
              ],
            },
            {
              kind: "form",
              fields: [
                {
                  label: "Leave type",
                  value: "Annual Leave",
                },
                {
                  label: "Requested days",
                  value: "3",
                },
              ],
              button: "Preview leave request",
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "PROJECT & TASK MANAGEMENT",
      titleWidth: 600,
      title: "From project plans to completed tasks",
      lead: ["Give every team a clearer way to organise projects, assign work and meet deadlines."],
      actions: [
        {
          label: "Explore Project Management",
          href: "/hr-projects",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Plan Projects",
          text: "Structure milestones, deadlines and deliverables.",
        },
        {
          icon: "i2f6721",
          title: "Assign Tasks",
          text: "Set priorities, owners and due dates.",
        },
        {
          icon: "i2f6721",
          title: "Track Progress",
          text: "See what's done, ongoing or pending.",
        },
        {
          icon: "i2f6721",
          title: "Collaborate",
          text: "Keep everyone informed and aligned.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Project & Task Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Board", "List", "Timeline"],
        panes: [
          [
            {
              kind: "board",
              columns: [
                {
                  title: "To Do",
                  count: "2",
                  cards: [
                    {
                      title: "Draft Q3 hiring plan",
                      avatar: {
                        initials: "TB",
                        color: "#55834C",
                      },
                      pill: {
                        text: "High",
                        tone: "r",
                      },
                      date: "Jul 12",
                    },
                    {
                      title: "Update leave policy",
                      avatar: {
                        initials: "DE",
                        color: "#2F5F2C",
                      },
                      pill: {
                        text: "Low",
                        tone: "n",
                      },
                      date: "Jul 18",
                    },
                  ],
                },
                {
                  title: "In Progress",
                  count: "2",
                  cards: [
                    {
                      title: "Payroll integration",
                      avatar: {
                        initials: "ZM",
                        color: "#C88D14",
                      },
                      pill: {
                        text: "High",
                        tone: "r",
                      },
                      date: "Jul 10",
                    },
                    {
                      title: "Onboarding checklist",
                      avatar: {
                        initials: "AO",
                        color: "#0B5224",
                      },
                      pill: {
                        text: "Medium",
                        tone: "y",
                      },
                      date: "Jul 14",
                    },
                  ],
                },
                {
                  title: "Done",
                  count: "1",
                  cards: [
                    {
                      title: "Org chart refresh",
                      avatar: {
                        initials: "AN",
                        color: "#1D6B37",
                      },
                      pill: {
                        text: "Medium",
                        tone: "y",
                      },
                      date: "Jul 02",
                    },
                  ],
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "Pi",
                  color: "#0B5224",
                  title: "Payroll integration",
                  sub: "Ada Okafor · Due Jul 10",
                  pill: {
                    text: "In Progress",
                    tone: "y",
                  },
                },
                {
                  initials: "Oc",
                  color: "#55834C",
                  title: "Onboarding checklist",
                  sub: "Tunde Bello · Due Jul 11",
                  pill: {
                    text: "In Progress",
                    tone: "y",
                  },
                },
                {
                  initials: "DQ",
                  color: "#C88D14",
                  title: "Draft Q3 hiring plan",
                  sub: "Zainab Musa · Due Jul 12",
                  pill: {
                    text: "To Do",
                    tone: "n",
                  },
                },
                {
                  initials: "Oc",
                  color: "#2F5F2C",
                  title: "Org chart refresh",
                  sub: "David Eze · Due Jul 13",
                  pill: {
                    text: "Done",
                    tone: "g",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "gantt",
              months: ["Jun", "Jul", "Aug", "Sep"],
              rows: [
                {
                  label: "Discovery",
                  left: 0,
                  width: 25.0,
                },
                {
                  label: "Design",
                  left: 18.0,
                  width: 30.0,
                },
                {
                  label: "Build",
                  left: 40.0,
                  width: 38.0,
                },
                {
                  label: "QA & launch",
                  left: 74.0,
                  width: 22.0,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "PERFORMANCE MANAGEMENT",
      chips: ["Goals & KPIs", "Employee Reviews", "Feedback", "Development Plans"],
      titleWidth: 600,
      title: "Give every goal a clear direction",
      lead: [
        "Set expectations, track results and support employee development with structured performance management.",
      ],
      actions: [
        {
          label: "Explore Performance Management",
          href: "/hr-performance",
          variant: "green",
        },
      ],
      features: [],
      columns: 1,
      flip: false,
      app: {
        title: "Cavaliers OS / Performance Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Team Goals", "Reviews", "Development"],
        panes: [
          [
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
                {
                  label: "Hiring plan",
                  value: "81%",
                  percent: 81,
                },
                {
                  label: "Product launch",
                  value: "44%",
                  percent: 44,
                },
              ],
            },
          ],
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Q3 review cycle",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Q3 review cycle",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Q3 review cycle",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Q3 review cycle",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "bars",
              items: [
                {
                  label: "Lead cross-team projects",
                  value: "60%",
                  percent: 60,
                },
                {
                  label: "Presentation skills",
                  value: "45%",
                  percent: 45,
                },
                {
                  label: "Design systems",
                  value: "80%",
                  percent: 80,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "PAYROLL MANAGEMENT",
      chips: ["Payroll", "Compensation", "Benefits", "Compliance", "Global Payments"],
      titleWidth: 600,
      title: "Payroll and day-to-day operations",
      lead: [
        "Manage salaries, payslips, deductions and employee benefits from a connected workforce system.",
      ],
      actions: [
        {
          label: "Explore Payroll Management",
          href: "/hr-payroll",
          variant: "green",
        },
      ],
      features: [],
      columns: 1,
      flip: true,
      app: {
        title: "Cavaliers OS / Payroll Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Payroll Summary", "Benefits", "Insights"],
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
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "",
                  color: "#0B5224",
                  title: "Health insurance",
                  sub: "HMO · Family plan",
                  pill: {
                    text: "Active",
                    tone: "g",
                  },
                },
                {
                  initials: "",
                  color: "#0B5224",
                  title: "Pension",
                  sub: "8% employer",
                  pill: {
                    text: "Active",
                    tone: "g",
                  },
                },
                {
                  initials: "",
                  color: "#0B5224",
                  title: "Learning stipend",
                  sub: "₦150k / year",
                  pill: {
                    text: "Active",
                    tone: "g",
                  },
                },
              ],
            },
          ],
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Total payroll",
                  value: "₦48.2m",
                  delta: "+3.2%",
                },
                {
                  label: "Avg. salary",
                  value: "₦612k",
                  delta: "",
                },
              ],
            },
            {
              kind: "chart",
              cols: [
                {
                  label: "May",
                  height: 79,
                },
                {
                  label: "Jun",
                  height: 85,
                },
                {
                  label: "Jul",
                  height: 83,
                },
                {
                  label: "Aug",
                  height: 92,
                },
                {
                  label: "Sep",
                  height: 96,
                },
                {
                  label: "Oct",
                  height: 100,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "productTabs",
      tone: "cream",
      eyebrow: "ONE PLATFORM. DIFFERENT WORKSPACES.",
      titleWidth: 900,
      bare: true,
      title: "Give everyone the tools they need",
      align: "center",
      panes: [
        {
          tab: "Employers & Business Owners",
          num: "01",
          title: "Employers & business owners",
          text: "View workforce activity, projects and team progress.",
          app: {
            title: "Cavaliers OS / Employers & Business Owners workspace",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "greet",
                  title: "Your team today",
                  sub: "Thursday, 6 November",
                },
                {
                  kind: "quick",
                  items: ["Approve leave (3)", "Team availability", "Review goals"],
                },
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Leave left",
                      value: "10 days",
                      delta: "",
                    },
                    {
                      label: "Next payday",
                      value: "28 Nov",
                      delta: "",
                    },
                    {
                      label: "Open requests",
                      value: "2",
                      delta: "",
                    },
                  ],
                },
              ],
            ],
          },
        },
        {
          tab: "HR Professionals",
          num: "02",
          title: "HR professionals",
          text: "Manage employee information, requests and HR processes.",
          app: {
            title: "Cavaliers OS / HR Professionals workspace",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "greet",
                  title: "People operations",
                  sub: "Thursday, 6 November",
                },
                {
                  kind: "quick",
                  items: ["Employee records", "Pending requests (12)", "Onboarding (4)"],
                },
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Leave left",
                      value: "10 days",
                      delta: "",
                    },
                    {
                      label: "Next payday",
                      value: "28 Nov",
                      delta: "",
                    },
                    {
                      label: "Open requests",
                      value: "2",
                      delta: "",
                    },
                  ],
                },
              ],
            ],
          },
        },
        {
          tab: "Managers & Team Leads",
          num: "03",
          title: "Managers & team leads",
          text: "Assign work, track team goals and review performance.",
          app: {
            title: "Cavaliers OS / Managers & Team Leads workspace",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "greet",
                  title: "Your team today",
                  sub: "Thursday, 6 November",
                },
                {
                  kind: "quick",
                  items: ["Approve leave (3)", "Team availability", "Review goals"],
                },
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Leave left",
                      value: "10 days",
                      delta: "",
                    },
                    {
                      label: "Next payday",
                      value: "28 Nov",
                      delta: "",
                    },
                    {
                      label: "Open requests",
                      value: "2",
                      delta: "",
                    },
                  ],
                },
              ],
            ],
          },
        },
        {
          tab: "Employees",
          num: "04",
          title: "Employees",
          text: "Access personal records, assigned tasks and requests.",
          app: {
            title: "Cavaliers OS / Employees workspace",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "greet",
                  title: "Good morning, Ada",
                  sub: "Thursday, 6 November",
                },
                {
                  kind: "quick",
                  items: ["Request leave", "View payslip", "Submit HR request"],
                },
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Leave left",
                      value: "10 days",
                      delta: "",
                    },
                    {
                      label: "Next payday",
                      value: "28 Nov",
                      delta: "",
                    },
                    {
                      label: "Open requests",
                      value: "2",
                      delta: "",
                    },
                  ],
                },
              ],
            ],
          },
        },
      ],
    },
    {
      after: [{ label: "Request a Demo", href: "#apply", variant: "green" }],
      type: "steps",
      tone: "white",
      steps: [
        {
          num: "01",
          title: "Create your workspace",
          text: "Set up your organisation, departments and teams.",
        },
        {
          num: "02",
          title: "Invite your people",
          text: "Add employees and assign roles and permissions.",
        },
        {
          num: "03",
          title: "Configure your tools",
          text: "Set up HR processes, projects, tasks and goals.",
        },
        {
          num: "04",
          title: "Manage & track",
          text: "Coordinate work and monitor workforce activities.",
        },
      ],
      eyebrow: "HOW IT WORKS",
      titleWidth: 720,
      title: "Get your people and work organised",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "WHY CAVALIERS OS?",
      titleWidth: 1240,
      title: "Less time on HR admin",
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "One connected platform",
            text: "Bring employees, projects and performance together.",
          },
          {
            num: "02",
            title: "Simpler processes",
            text: "Reduce repetitive administration and manual work.",
          },
          {
            num: "03",
            title: "Greater accountability",
            text: "Keep responsibilities, goals and deadlines clear.",
          },
          {
            num: "04",
            title: "Better visibility",
            text: "Follow people, projects and team progress.",
          },
          {
            num: "05",
            title: "Workspaces for every role",
            text: "Support HR teams, managers and employees.",
          },
          {
            num: "06",
            title: "Flexible workforce solutions",
            text: "Explore products that match your business needs.",
          },
        ],
      },
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "idfd41e",
          title: "Startups & SMEs",
          tint: true,
          text: "Organise HR, projects and everyday operations.",
        },
        {
          icon: "id89e2e",
          title: "Enterprises",
          tint: true,
          text: "Coordinate workforce processes across departments.",
        },
        {
          icon: "iecd9a7",
          title: "Remote teams",
          tint: true,
          text: "Keep people and work connected across locations.",
        },
        {
          icon: "ic6f087",
          title: "Agencies & professional services",
          tint: true,
          text: "Manage projects, employees and client deliverables.",
        },
        {
          icon: "i893406",
          title: "HR & operations teams",
          tint: true,
          text: "Simplify employee administration and workforce processes.",
        },
      ],
      eyebrow: "BUILT FOR MODERN TEAMS",
      titleWidth: 720,
      title: "A better way to work, whatever your team looks like",
    },
    {
      type: "journey",
      footer: { action: { label: "Explore Cavaliers OS", href: "/", variant: "outline" } },
      tone: "white",
      eyebrow: "FROM HIRING TO MANAGING YOUR WORKFORCE",
      titleWidth: 900,
      title: "One partner for every stage of your workforce",
      align: "center",
      tabs: [
        {
          label: "Attract",
          num: "01",
          title: "Attract",
          text: "Advertise jobs and reach potential candidates.",
          chips: ["Job Advertising", "Talent Marketplace", "Employer Branding"],
        },
        {
          label: "Hire",
          num: "02",
          title: "Hire",
          text: "Recruit employees, specialists and freelancers.",
          chips: ["Talent Search", "AI Talent", "Freelancers"],
        },
        {
          label: "Employ",
          num: "03",
          title: "Employ",
          text: "Explore global employment, payroll and outsourcing.",
          chips: ["Employer of Record", "Outsourcing", "Global Payroll"],
        },
        {
          label: "Manage",
          num: "04",
          title: "Manage",
          text: "Organise people, projects, tasks and performance.",
          chips: [
            "Employee Management",
            "Project & Task Management",
            "Performance Management",
            "Payroll",
          ],
        },
      ],
    },
    {
      type: "band",
      tone: "cream",
      eyebrow: "PRICING",
      titleWidth: 640,
      title: "Choose the workforce solutions your business needs",
      lead: [
        "Explore HR, work management, performance and payroll solutions that fit your organisation.",
      ],
      note: "Pricing, subscriptions and module availability will be confirmed before launch.",
      actions: [
        {
          label: "Explore Pricing",
          href: "/hr-pricing",
          variant: "green",
        },
        {
          label: "Talk to Sales",
          href: "/contact",
          variant: "outline",
        },
      ],
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about workforce management",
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
            q: "What is Cavaliers OS Workforce Management?",
            a: [
              "A connected suite of tools for managing employees, HR processes, projects, tasks, performance and payroll.",
            ],
          },
          {
            q: "Can I manage employees and projects together?",
            a: [
              "That's the goal of the WORK suite: connecting people management and everyday work.",
            ],
          },
          {
            q: "Does Cavaliers OS have task management?",
            a: [
              "Task Management is a planned product for assigning responsibilities, tracking deadlines and organising team work.",
            ],
          },
          {
            q: "Can employees access their own workspace?",
            a: [
              "The planned employee workspace will support access to relevant records, tasks, requests and goals.",
            ],
          },
          {
            q: "Can managers review employee performance?",
            a: [
              "The Performance Management solution is designed around goals, reviews, feedback and development.",
            ],
          },
          {
            q: "Does Cavaliers OS support payroll?",
            a: [
              "Payroll, compensation and global workforce payments form part of the wider product ecosystem.",
            ],
          },
          {
            q: "Can I select individual solutions?",
            a: [
              "Modular access is planned. Packages and availability will be confirmed before launch.",
            ],
          },
          {
            q: "Is Cavaliers OS suitable for remote teams?",
            a: [
              "The planned workspaces are designed to support office-based and distributed teams.",
            ],
          },
          {
            q: "Can it grow with my business?",
            a: [
              "Workspaces, departments and modules are designed to scale from small teams to multi-department organisations.",
            ],
          },
          {
            q: "How do I get started?",
            a: [
              "Request a demo and our team will walk you through the solutions that fit your organisation.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      eyebrow: "REQUEST A DEMO",
      points: [
        "Explore the relevant product capabilities.",
        "Discuss your organisation’s workforce needs.",
        "Understand the proposed implementation options.",
      ],
      titleWidth: 560,
      title: "Find the right workforce solutions for your team",
      lead: ["Tell us about your organisation and what you want to manage better."],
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
                name: "wsize",
                label: "Company size",
                kind: "select",
                required: true,
                options: ["1–10", "11–50", "51–200", "201–500", "501–1,000", "1,000+"],
              },
            ],
            [
              {
                name: "country",
                label: "Country",
                kind: "text",
                placeholder: "e.g. Nigeria",
                required: true,
              },
              {
                name: "wsol",
                label: "Solutions of interest",
                kind: "select",
                required: true,
                options: [
                  "HRIS & Employee Management",
                  "Onboarding & Offboarding",
                  "Time, Attendance & Leave",
                  "Employee Self-Service",
                  "Project & Task Management",
                  "Performance & Goals",
                  "Payroll & Compensation",
                  "Global Payroll & Compliance",
                  "Complete Workforce Management",
                ],
              },
            ],
            [
              {
                name: "wmsg",
                label: "Additional information",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us what you’d like to improve…",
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
          submit: "Submit Enquiry",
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
      title: "See the HR platform with your own team",
      lead: [
        "Bring HR, projects, tasks, performance and workforce operations together with Cavaliers OS.",
      ],
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "yellow",
        },
        {
          label: "Explore Solutions",
          href: "#features",
          variant: "ghost",
        },
      ],
    },
  ],
};
