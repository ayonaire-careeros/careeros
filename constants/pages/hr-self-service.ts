import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-self-service",
  template: "hr-feature",
  title: "Employee Self-Service & HR Workspaces",
  description:
    "Put employee records, payslips, requests and everyday HR services within reach, with connected workspaces for employees, managers and HR teams.",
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
          label: "Employee Self-Service & HR Workspaces",
        },
      ],
      eyebrow: "EMPLOYEE SELF-SERVICE & HR WORKSPACE SOFTWARE",
      title: "Let employees handle their own HR requests",
      lead: "Put employee records, payslips, requests and everyday HR services within reach, with connected workspaces for employees, managers and HR teams.",
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Explore Workspaces",
          href: "#features",
          variant: "outline",
        },
      ],
      mock: {
        title: "Cavaliers OS / Employee Self-Service & HR Workspaces",
        flat: false,
        badge: "Demo data",
        tabs: ["Employee", "Manager", "HR"],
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
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          title: "More independence for employees",
          tint: true,
          text: "Access personal information and manage routine HR requests.",
        },
        {
          icon: "id89e2e",
          title: "Less administrative work for HR",
          tint: true,
          text: "Reduce paperwork, repeated enquiries and manual follow-ups.",
        },
        {
          icon: "ic2e545",
          title: "Better visibility for managers",
          tint: true,
          text: "Keep team information, requests and approvals within reach.",
        },
      ],
      eyebrow: "THE VALUE",
      titleWidth: 900,
      title: "Your HR team has better things to do than answer the same questions",
      leadWidth: 720,
      lead: [
        "Give employees direct access to everyday HR services while reducing administrative work and keeping managers in control.",
      ],
      align: "center",
      id: "features",
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "EMPLOYEE SELF-SERVICE PORTAL",
      titleWidth: 600,
      title: "Everything your employees need, right where they need it",
      lead: [
        "Give employees a personal workspace to access important information, manage requests and stay connected to their work life.",
      ],
      actions: [
        {
          label: "Explore Employee Self-Service",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Personal Information & Documents",
          text: "View employment details, update permitted information and access important documents.",
        },
        {
          icon: "i2f6721",
          title: "Payslips & Compensation",
          text: "Access payslips, earnings information and compensation records.",
        },
        {
          icon: "i2f6721",
          title: "Leave & Attendance",
          text: "Request time off, check leave balances and review attendance history.",
        },
        {
          icon: "i2f6721",
          title: "HR Requests & Approvals",
          text: "Submit employment-related requests and follow their progress.",
        },
        {
          icon: "i2f6721",
          title: "Benefits & Entitlements",
          text: "View available benefits, entitlements and relevant policies.",
        },
        {
          icon: "i2f6721",
          title: "Company Updates & Resources",
          text: "Access announcements, workplace information and employee resources.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Employee Self-Service Portal",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "My Records", "Requests", "Payslips"],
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
          [
            {
              kind: "profile",
              initials: "AO",
              color: "#0B5224",
              name: "Ada Okafor",
              sub: "Product Designer · Design",
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Employee ID",
                  value: "CAV-0142",
                  total: false,
                },
                {
                  label: "Manager",
                  value: "Tunde Bello",
                  total: false,
                },
                {
                  label: "Location",
                  value: "Lagos, Nigeria",
                  total: false,
                },
                {
                  label: "Start date",
                  value: "12 Mar 2023",
                  total: false,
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
                  sub: "Employment letter",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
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
              kind: "lines",
              rows: [
                {
                  label: "October 2026",
                  value: "₦612,400",
                  total: false,
                },
                {
                  label: "September 2026",
                  value: "₦598,900",
                  total: false,
                },
                {
                  label: "August 2026",
                  value: "₦598,900",
                  total: false,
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
      eyebrow: "MANAGER WORKSPACE",
      titleWidth: 600,
      title: "Give managers a clearer view of their teams",
      lead: [
        "Bring team information, employee availability, requests and responsibilities together so managers can focus on leading their people.",
      ],
      actions: [
        {
          label: "Explore Manager Workspace",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "iedfb2b",
          title: "Team Overview",
          text: "Access employee profiles, roles and reporting relationships.",
        },
        {
          icon: "i471246",
          title: "Leave & Attendance Visibility",
          text: "See who's available, absent or on leave.",
        },
        {
          icon: "i07e3e0",
          title: "Requests & Approvals",
          text: "Review and respond to employee requests.",
        },
        {
          icon: "i44f264",
          title: "Tasks & Responsibilities",
          text: "Track assigned work and team activities.",
        },
        {
          icon: "i7595b6",
          title: "Performance & Development",
          text: "Keep employee goals, feedback and reviews within reach.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Manager Workspace",
        flat: false,
        badge: "Demo data",
        tabs: ["My Team", "Approvals", "Tasks"],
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
                    text: "On Leave",
                    tone: "n",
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
                  sub: "Employment letter",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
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
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "HR ADMINISTRATOR WORKSPACE",
      titleWidth: 600,
      title: "One place to keep your people operations moving",
      lead: [
        "Manage employee information, HR requests, approvals and workforce activities with greater visibility and control.",
      ],
      actions: [
        {
          label: "Explore HR Management",
          href: "/hr-employee",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i720570",
          title: "Employee Records & Documents",
          text: "Manage employee profiles, employment details and HR files.",
        },
        {
          icon: "i07e3e0",
          title: "HR Requests & Approvals",
          text: "Review submissions and coordinate administrative decisions.",
        },
        {
          icon: "i24bf81",
          title: "Organisation & Access Management",
          text: "Manage departments, reporting structures and role-based permissions.",
        },
        {
          icon: "iedfb2b",
          title: "Employee Lifecycle Management",
          text: "Coordinate onboarding, promotions, transfers and offboarding.",
        },
        {
          icon: "i149ad4",
          title: "Workforce Overview & Reporting",
          text: "Access employee information, workforce summaries and HR activity reports.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Hr Administrator Workspace",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Directory", "Requests", "Onboarding"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Employees",
                  value: "248",
                  delta: "",
                },
                {
                  label: "Pending requests",
                  value: "12",
                  delta: "",
                },
                {
                  label: "New hires",
                  value: "4",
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
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product · Product Manager",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Engineering · Backend Engineer",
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
                  sub: "Leave request · 3 days",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave request · 3 days",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Leave request · 3 days",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Leave request · 3 days",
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
                  label: "Ada Okafor",
                  value: "80%",
                  percent: 80,
                },
                {
                  label: "Kofi Mensah",
                  value: "45%",
                  percent: 45,
                },
                {
                  label: "Amara Nwosu",
                  value: "20%",
                  percent: 20,
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "ecosystem",
      tone: "cream",
      eyebrow: "CONNECTED WORKFORCE MANAGEMENT",
      titleWidth: 900,
      title: "One workspace, connected to the rest of your business",
      leadWidth: 720,
      lead: [
        "Bring everyday employee services together with the HR and workforce tools your organisation relies on.",
      ],
      align: "center",
      hub: {
        title: "Cavaliers OS",
        sub: "WORK",
      },
      nodes: [
        {
          icon: "ibb9987",
          title: "Payroll & Compensation",
          text: "Payslips, earnings, payroll information and compensation records.",
          href: "/hr-payroll",
        },
        {
          icon: "i66f7a7",
          title: "Time, Attendance & Leave",
          text: "Working hours, leave requests, attendance and schedules.",
          href: "/hr-time",
        },
        {
          icon: "i7ad64d",
          title: "Project & Task Management",
          text: "Employee assignments, team projects and work progress.",
          href: "/hr-projects",
        },
        {
          icon: "i149ad4",
          title: "Performance Management",
          text: "Goals, performance reviews and employee feedback.",
          href: "/hr-performance",
        },
        {
          icon: "icd4dbc",
          title: "Learning & Development",
          text: "Training, skills development and career growth.",
          href: "/hr-performance",
        },
        {
          icon: "id89e2e",
          title: "Benefits & Financial Wellness",
          text: "Employee benefits and available financial wellness services.",
          href: "/hr-payroll",
        },
      ],
      columns: 6,
      action: {
        label: "Explore Workforce Management",
        href: "/hr",
        variant: "green",
      },
    },
    {
      type: "split",
      tone: "white",
      titleWidth: 1240,
      title: "Questions about employee self-service & HR workspaces",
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
            q: "What is an employee self-service portal?",
            a: [
              "An employee self-service portal allows employees to access personal information, documents and everyday HR services without contacting HR for every request.",
            ],
          },
          {
            q: "Can employees access and download their payslips?",
            a: [
              "Payslip access is part of the planned Employee Self-Service Workspace, connected to Cavaliers OS Payroll & Compensation.",
            ],
          },
          {
            q: "Can employees request leave through their workspace?",
            a: [
              "The planned workspace allows employees to submit leave requests, check their balances and follow approval status.",
            ],
          },
          {
            q: "Can managers approve employee requests?",
            a: [
              "The Manager Workspace is designed to support reviews and approvals for requests assigned to managers.",
            ],
          },
          {
            q: "Can employees update their personal information?",
            a: [
              "Employees can make permitted information updates, subject to approval and access controls where required.",
            ],
          },
          {
            q: "Can HR administrators manage multiple departments?",
            a: [
              "The proposed HR workspace includes department management, employee records and organisation-wide administrative controls.",
            ],
          },
          {
            q: "Does every employee have the same permissions?",
            a: ["No. Access is designed around assigned roles, responsibilities and permissions."],
          },
          {
            q: "Does Cavaliers OS connect with other workforce management products?",
            a: [
              "The workspaces are designed to connect with HRIS, payroll, attendance, project management, performance and other workforce products.",
            ],
          },
          {
            q: "Can employees use the workspace on mobile?",
            a: ["The planned workspaces are designed for desktop and mobile browsers."],
          },
          {
            q: "Can we share company announcements?",
            a: [
              "Company updates and employee resources are part of the proposed self-service portal.",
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
        "Discuss your organisation's workforce needs.",
        "Understand the proposed implementation options.",
      ],
      titleWidth: 560,
      title: "See how Cavaliers OS can work for your team",
      lead: [
        "Discover how connected employee, manager and HR workspaces can simplify everyday people operations.",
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
                  "Employee Self-Service",
                  "Manager Workspace",
                  "HR Management",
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
          submit: "Request a Demo",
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
      title: "Better employee experiences start with better HR systems",
      lead: [
        "Give employees more independence, managers better visibility and HR teams more time for the work that matters.",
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
