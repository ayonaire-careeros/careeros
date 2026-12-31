import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-onboarding",
  template: "hr-feature",
  title: "Onboarding & Offboarding",
  description:
    "Give employees a better start and manage exits with less paperwork. Bring onboarding, documentation, task assignments and approvals into one connected HR platfo",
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
          label: "Onboarding & Offboarding",
        },
      ],
      eyebrow: "EMPLOYEE ONBOARDING & OFFBOARDING SOFTWARE",
      title: "Onboarding and offboarding without the checklist chaos",
      lead: "Give employees a better start and manage exits with less paperwork. Bring onboarding, documentation, task assignments and approvals into one connected HR platform.",
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Explore Features",
          href: "#features",
          variant: "outline",
        },
      ],
      mock: {
        title: "Cavaliers OS / Employee Onboarding & Offboarding",
        flat: false,
        badge: "Demo data",
        tabs: ["New Hires", "In Progress", "Exits"],
        panes: [
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "KM",
                  color: "#0B5224",
                  title: "Kofi Mensah",
                  sub: "Onboarding · IT & HR",
                  amount: "45%",
                  progress: 45,
                  pill: null,
                },
                {
                  initials: "AN",
                  color: "#55834C",
                  title: "Amara Nwosu",
                  sub: "Preboarding · HR",
                  amount: "20%",
                  progress: 20,
                  pill: null,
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
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
                  pill: {
                    text: "In Review",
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
                  initials: "DE",
                  color: "#0B5224",
                  title: "David Eze",
                  sub: "Offboarding · IT & Ops",
                  amount: "80%",
                  progress: 80,
                  pill: null,
                },
                {
                  initials: "AO",
                  color: "#55834C",
                  title: "Ada Okafor",
                  sub: "Handover · Manager",
                  amount: "35%",
                  progress: 35,
                  pill: null,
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
          icon: "i24bf81",
          title: "Less administrative work",
          tint: true,
          text: "Replace scattered documents and manual follow-ups with organised workflows.",
        },
        {
          icon: "i893406",
          title: "A better employee experience",
          tint: true,
          text: "Give employees clear information and expectations at every stage.",
        },
        {
          icon: "i149ad4",
          title: "Nothing gets overlooked",
          tint: true,
          text: "Keep responsibilities, deadlines and outstanding activities visible.",
        },
      ],
      eyebrow: "THE VALUE",
      titleWidth: 900,
      title: "A better employee experience shouldn't create more work for HR",
      leadWidth: 720,
      lead: [
        "From the moment someone accepts an offer to the day they leave, make every step easier for the people managing the process and the employees going through it.",
      ],
      align: "center",
    },
    {
      type: "productTabs",
      id: "features",
      tone: "white",
      eyebrow: "OUR EMPLOYEE LIFECYCLE SOLUTIONS",
      titleWidth: 900,
      title: "From offer letter to last day",
      leadWidth: 720,
      lead: [
        "Whether someone's joining, changing roles or leaving, keep the people, documents and processes involved organised.",
      ],
      align: "center",
      panes: [
        {
          tab: "Onboarding",
          num: "01 · Onboarding",
          title: "A great first day starts long before the employee arrives",
          text: "Prepare new hires, collect documents and coordinate everything they need to get started.",
          app: {
            title: "Cavaliers OS / Onboarding",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "checklist",
                  items: [
                    {
                      text: "Sign employment contract",
                      done: true,
                    },
                    {
                      text: "Upload ID document",
                      done: true,
                    },
                    {
                      text: "Complete bank details",
                      done: false,
                    },
                    {
                      text: "Read company handbook",
                      done: false,
                    },
                    {
                      text: "Meet your manager",
                      done: false,
                    },
                    {
                      text: "Set up laptop & accounts",
                      done: false,
                    },
                  ],
                },
                {
                  kind: "progress",
                  label: "Progress",
                  percent: 33,
                  value: "33%",
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Preboarding & Document Collection",
              text: "Employment forms, personal information and joining requirements.",
            },
            {
              title: "Employee Onboarding Workflows",
              text: "Structured activities from offer acceptance to onboarding completion.",
            },
            {
              title: "Onboarding Checklists",
              text: "New-hire requirements, tasks and completion tracking.",
            },
            {
              title: "Task Assignment & Approvals",
              text: "Responsibilities for HR teams, managers and employees.",
            },
            {
              title: "Employee Orientation & Resources",
              text: "Company information, policies and onboarding materials.",
            },
            {
              title: "Onboarding Progress Tracking",
              text: "Visibility into completed activities and outstanding requirements.",
            },
          ],
          action: {
            label: "Explore Employee Onboarding",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Internal Transitions",
          num: "02 · Internal Transitions",
          title: "Keep the employee experience consistent as people grow",
          text: "Make promotions, transfers and reporting changes easier to coordinate across your organisation.",
          app: {
            title: "Cavaliers OS / Internal Transitions",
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
            ],
          },
          solutions: [
            {
              title: "Promotions & Role Changes",
              text: "Updated positions, responsibilities and employment information.",
            },
            {
              title: "Department Transfers",
              text: "Team movements and department assignments.",
            },
            {
              title: "Manager & Reporting Changes",
              text: "Reporting relationships and management updates.",
            },
            {
              title: "Employment Record Updates",
              text: "Accurate records of internal employee changes.",
            },
            {
              title: "Transition Approvals & Checklists",
              text: "Required documentation, handovers and approvals.",
            },
          ],
          action: {
            label: "Explore Employee Transitions",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Offboarding",
          num: "03 · Offboarding",
          title: "A professional exit is part of a great employee experience",
          text: "Bring structure to employee departures and make sure important responsibilities are completed.",
          app: {
            title: "Cavaliers OS / Offboarding",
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
            ],
          },
          solutions: [
            {
              title: "Offboarding Workflows",
              text: "Structured exit activities and assigned responsibilities.",
            },
            {
              title: "Exit Documents & Records",
              text: "Resignation records, employment letters and exit documentation.",
            },
            {
              title: "Work & Knowledge Handover",
              text: "Transfer of projects, responsibilities and relevant information.",
            },
            {
              title: "Asset Return Management",
              text: "Company equipment, assigned assets and clearance records.",
            },
            {
              title: "Access Removal Coordination",
              text: "Checklists for account and system access changes.",
            },
            {
              title: "Final Clearance & Exit Approvals",
              text: "Outstanding obligations, approvals and employment status updates.",
            },
          ],
          action: {
            label: "Explore Employee Offboarding",
            href: "#apply",
            variant: "green",
          },
        },
      ],
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "THE NEW-HIRE EXPERIENCE",
      titleWidth: 600,
      title: "Give new hires everything they need to feel ready",
      lead: [
        "Help employees settle into their new roles with clear instructions, onboarding tasks and access to important company information.",
      ],
      actions: [
        {
          label: "Explore Onboarding",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Before Day One",
          text: "Collect documents and share joining requirements.",
        },
        {
          icon: "i2f6721",
          title: "On Their First Day",
          text: "Provide the information, policies and resources they need.",
        },
        {
          icon: "i2f6721",
          title: "During Their First Weeks",
          text: "Help them complete activities and follow their progress.",
        },
      ],
      columns: 1,
      flip: false,
      app: {
        title: "Cavaliers OS / The New-Hire Experience",
        flat: false,
        badge: "Demo data",
        tabs: ["Welcome", "Checklist", "Documents"],
        panes: [
          [
            {
              kind: "phoneHead",
              small: "Welcome to Cavaliers, Kofi",
              value: "Starts Mon, 3 Nov",
              text: "Your onboarding is 40% complete",
            },
            {
              kind: "bars",
              items: [
                {
                  label: "Onboarding progress",
                  value: "40%",
                  percent: 40,
                },
              ],
            },
          ],
          [
            {
              kind: "checklist",
              items: [
                {
                  text: "Sign employment contract",
                  done: true,
                },
                {
                  text: "Upload ID document",
                  done: true,
                },
                {
                  text: "Complete bank details",
                  done: false,
                },
                {
                  text: "Read company handbook",
                  done: false,
                },
                {
                  text: "Meet your manager",
                  done: false,
                },
                {
                  text: "Set up laptop & accounts",
                  done: false,
                },
              ],
            },
            {
              kind: "progress",
              label: "Progress",
              percent: 33,
              value: "33%",
            },
          ],
          [
            {
              kind: "docs",
              items: [
                {
                  label: "Signed offer letter",
                  state: "Done",
                },
                {
                  label: "ID document",
                  state: "Done",
                },
                {
                  label: "Bank details form",
                  state: "Due",
                },
                {
                  label: "Tax form",
                  state: "Due",
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "productTabs",
      bare: true,
      tone: "white",
      eyebrow: "HR & MANAGER COORDINATION",
      titleWidth: 900,
      title: "Everyone knows their part in each new start",
      leadWidth: 720,
      lead: [
        "Onboarding involves more than HR. Give managers, operations teams and new employees a clearer way to work together.",
      ],
      align: "center",
      panes: [
        {
          tab: "HR",
          num: "01",
          title: "HR",
          text: "Coordinate employee records, documents and onboarding activities.",
          app: {
            title: "Cavaliers OS / HR workspace",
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
          tab: "Manager",
          num: "02",
          title: "Manager",
          text: "Handle team introductions, role preparation and assigned tasks.",
          app: {
            title: "Cavaliers OS / Manager workspace",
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
          tab: "IT & Operations",
          num: "03",
          title: "IT & operations",
          text: "Track equipment, access requests and workplace requirements.",
          app: {
            title: "Cavaliers OS / IT & Operations workspace",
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
          tab: "Employee",
          num: "04",
          title: "Employee",
          text: "Complete assigned activities and submit required information.",
          app: {
            title: "Cavaliers OS / Employee workspace",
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
      type: "spotlight",
      tone: "cream",
      eyebrow: "EMPLOYEE OFFBOARDING",
      titleWidth: 600,
      title: "When someone leaves, your business should be ready",
      lead: [
        "Employee departures involve documents, handovers, equipment and access. Keep the process organised so your people can move forward without unnecessary complications.",
      ],
      actions: [
        {
          label: "Explore Employee Offboarding",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "A Clear Exit Process",
          text: "Know what's required before an employee's final day.",
        },
        {
          icon: "i2f6721",
          title: "Accountable Handovers",
          text: "Make outstanding work and responsibilities visible.",
        },
        {
          icon: "i2f6721",
          title: "Documented Clearances",
          text: "Keep records of completed exit requirements.",
        },
      ],
      columns: 1,
      flip: true,
      app: {
        title: "Cavaliers OS / Employee Offboarding",
        flat: false,
        badge: "Demo data",
        tabs: ["Pending", "In Progress", "Completed"],
        panes: [
          [
            {
              kind: "list",
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "HR clearance",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Work handover",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Equipment return",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "IT access review",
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
                  sub: "HR clearance",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Work handover",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Equipment return",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "IT access review",
                  pill: {
                    text: "In Review",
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
                  sub: "HR clearance",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Work handover",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Equipment return",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "IT access review",
                  pill: {
                    text: "Completed",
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
      type: "ecosystem",
      tone: "white",
      eyebrow: "CONNECTED HR & WORKFORCE MANAGEMENT",
      titleWidth: 900,
      title: "Employee information that stays useful beyond onboarding",
      leadWidth: 720,
      lead: [
        "With Cavaliers OS, employee lifecycle management is designed to work alongside the wider HR and workforce management suite.",
      ],
      align: "center",
      hub: {
        title: "Cavaliers OS",
        sub: "WORK",
      },
      nodes: [
        {
          icon: "i893406",
          title: "HRIS & Employee Management",
          text: "Keep employee records and employment history organised.",
          href: "/hr-employee",
        },
        {
          icon: "ibb9987",
          title: "Payroll & Compensation",
          text: "Coordinate employment changes with relevant payroll processes.",
          href: "/hr-payroll",
        },
        {
          icon: "i7ad64d",
          title: "Project & Task Management",
          text: "Manage onboarding assignments and employee work handovers.",
          href: "/hr-projects",
        },
        {
          icon: "iedfb2b",
          title: "Employee Self-Service",
          text: "Give employees access to permitted records and requests.",
          href: "/hr-self-service",
        },
      ],
      columns: 3,
      action: {
        label: "Explore Workforce Management",
        href: "/hr",
        variant: "green",
      },
    },
    {
      after: [{ label: "Request a Demo", href: "#apply", variant: "green" }],
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Choose a process",
          text: "Select onboarding, employee transition or offboarding.",
        },
        {
          num: "02",
          title: "Assign responsibilities",
          text: "Set tasks, owners and required approvals.",
        },
        {
          num: "03",
          title: "Follow progress",
          text: "Monitor documents, activities and outstanding requirements.",
        },
        {
          num: "04",
          title: "Complete & update",
          text: "Close the workflow and update the employee record.",
        },
      ],
      eyebrow: "HOW IT WORKS",
      titleWidth: 720,
      title: "Get new hires started without getting buried in admin",
    },
    {
      type: "split",
      tone: "white",
      titleWidth: 1240,
      title: "Common questions",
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
            q: "What is employee onboarding and offboarding software?",
            a: [
              "Software that helps organisations coordinate employee joining and exit processes, including documentation, tasks and approvals.",
            ],
          },
          {
            q: "Can we prepare employees before their first day?",
            a: [
              "The planned preboarding experience includes document collection, joining requirements and employee information.",
            ],
          },
          {
            q: "Can managers and other departments participate in onboarding?",
            a: [
              "The proposed workflows allow responsibilities to be assigned to HR, managers, employees and other teams.",
            ],
          },
          {
            q: "Can we create onboarding checklists?",
            a: ["Customisable onboarding checklists are part of the planned solution."],
          },
          {
            q: "Can Cavaliers OS manage promotions and department transfers?",
            a: [
              "Yes. The proposed employee transition workflows cover promotions, transfers and reporting changes.",
            ],
          },
          {
            q: "Can we track outstanding exit requirements?",
            a: [
              "The planned offboarding tracker provides visibility into handovers, documentation and clearance activities.",
            ],
          },
          {
            q: "Can offboarding automatically remove access to other applications?",
            a: [
              "Access removal can be coordinated through checklists. Automated revocation would depend on the integrations implemented.",
            ],
          },
          {
            q: "Does the solution connect with Cavaliers OS HRIS?",
            a: [
              "Employee lifecycle workflows are designed to connect with the wider HRIS and workforce management ecosystem.",
            ],
          },
          {
            q: "Can we use different checklists for different roles?",
            a: [
              "Role- and department-specific onboarding templates are part of the proposed functionality.",
            ],
          },
          {
            q: "Can new hires complete tasks on their phone?",
            a: ["The planned new-hire portal is designed to work on desktop and mobile browsers."],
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
      title: "Let's make employee transitions easier",
      lead: ["Tell us about your organisation and the HR processes you'd like to improve."],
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
                label: "Solution of interest",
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
      title: "Better employee experiences start with better processes",
      lead: [
        "From the first welcome to the final handover, give your people a more organised experience with Cavaliers OS.",
      ],
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "yellow",
        },
        {
          label: "Explore HR Solutions",
          href: "/hr",
          variant: "ghost",
        },
      ],
    },
  ],
};
