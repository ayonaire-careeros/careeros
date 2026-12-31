import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-employee",
  template: "hr-feature",
  title: "HRIS & Employee Management",
  description:
    "Manage employee records, documents, departments and everyday HR operations with one connected system built for modern businesses.",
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
          label: "HRIS & Employee Management",
        },
      ],
      eyebrow: "HRIS & EMPLOYEE MANAGEMENT SOFTWARE",
      title: "One HR platform for the entire employee lifecycle",
      lead: "Manage employee records, documents, departments and everyday HR operations with one connected system built for modern businesses.",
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
        title: "Cavaliers OS / HRIS & Employee Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Employees", "Departments", "Requests"],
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
              kind: "bars",
              items: [
                {
                  label: "Engineering",
                  value: "34%",
                  percent: 34,
                },
                {
                  label: "Operations",
                  value: "26%",
                  percent: 26,
                },
                {
                  label: "Product",
                  value: "18%",
                  percent: 18,
                },
                {
                  label: "People",
                  value: "12%",
                  percent: 12,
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
                  sub: "Leave · Document · Update",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · Document · Update",
                  pill: {
                    text: "In Review",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Leave · Document · Update",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Leave · Document · Update",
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
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i720570",
          title: "Centralised employee records",
          tint: true,
          text: "Keep employee information organised and accessible.",
        },
        {
          icon: "i0177c0",
          title: "Organised people & teams",
          tint: true,
          text: "Manage departments, positions and reporting relationships.",
        },
        {
          icon: "i24cfea",
          title: "Simpler HR administration",
          tint: true,
          text: "Reduce paperwork, scattered records and repetitive processes.",
        },
      ],
      eyebrow: "BUILT INTO ONE PLATFORM",
      titleWidth: 900,
      title: "How employee management connects to the rest of HR",
      leadWidth: 720,
      lead: [
        "Give HR teams a simpler way to organise employee information, manage processes and support the people behind your business.",
      ],
      align: "center",
    },
    {
      type: "productTabs",
      id: "features",
      tone: "white",
      eyebrow: "EXPLORE OUR HRIS FEATURES",
      titleWidth: 900,
      title: "Employee records HR can trust",
      leadWidth: 720,
      lead: [
        "From employee information to everyday requests, manage the work that keeps your people operations running.",
      ],
      align: "center",
      panes: [
        {
          tab: "Employee Records",
          num: "01 · Employee Records",
          title: "All the employee information you need, without the paperwork",
          text: "Keep employee details, employment history and important documents organised in one place.",
          app: {
            title: "Cavaliers OS / Employee Records",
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
              title: "Employee Directory",
              text: "Search and organise employees by name, role or department.",
            },
            {
              title: "Employee Profiles",
              text: "Personal information, contact details and employment records.",
            },
            {
              title: "Employment Records",
              text: "Job titles, employment dates, contracts and work history.",
            },
            {
              title: "Employee Documents",
              text: "Contracts, employment letters, policies and HR files.",
            },
            {
              title: "Employee Status Management",
              text: "Active employees, employment changes and exits.",
            },
          ],
          action: {
            label: "Explore Employee Records",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Organisation Management",
          num: "02 · Organisation Management",
          title: "A better way to organise your people as your business grows",
          text: "Manage departments, reporting relationships and employee responsibilities without the complexity.",
          app: {
            title: "Cavaliers OS / Organisation Management",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "org",
                  top: {
                    initials: "AO",
                    color: "#0B5224",
                    name: "Ada Okafor",
                    role: "Head of Overview",
                  },
                  reports: [
                    {
                      initials: "TB",
                      color: "#55834C",
                      name: "Tunde Bello",
                      role: "Overview",
                    },
                    {
                      initials: "ZM",
                      color: "#C88D14",
                      name: "Zainab Musa",
                      role: "Overview",
                    },
                    {
                      initials: "DE",
                      color: "#2F5F2C",
                      name: "David Eze",
                      role: "Overview",
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Departments & Teams",
              text: "Business units, team structures and employee assignments.",
            },
            {
              title: "Job Roles & Positions",
              text: "Job titles, designations and responsibilities.",
            },
            {
              title: "Reporting Lines",
              text: "Managers, team leads and reporting relationships.",
            },
            {
              title: "Organisation Chart",
              text: "Visual representation of departments and team structures.",
            },
            {
              title: "Roles & Permissions",
              text: "User access and administrative controls.",
            },
          ],
          action: {
            label: "Explore Organisation Management",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Employee Lifecycle",
          num: "03 · Employee Lifecycle",
          title: "Support every stage of employment, from joining to moving on",
          text: "Keep employee records and HR processes up to date throughout the employment journey.",
          app: {
            title: "Cavaliers OS / Employee Lifecycle",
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
              title: "Employee Onboarding",
              text: "New-hire records, documentation and onboarding activities.",
            },
            {
              title: "Employee Management",
              text: "Employment information, updates and employee records.",
            },
            {
              title: "Promotions & Transfers",
              text: "Role changes, department transfers and position updates.",
            },
            {
              title: "Employee History",
              text: "Employment milestones and historical records.",
            },
            {
              title: "Employee Offboarding",
              text: "Exit processes, documentation and handover activities.",
            },
          ],
          action: {
            label: "Explore Employee Lifecycle",
            href: "/hr-onboarding",
            variant: "green",
          },
        },
        {
          tab: "HR Administration",
          num: "04 · HR Administration",
          title: "Spend less time on routine HR admin",
          text: "Simplify employee requests, approvals and documentation with organised HR workflows.",
          app: {
            title: "Cavaliers OS / HR Administration",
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
              title: "HR Requests",
              text: "Employee enquiries and HR support requests.",
            },
            {
              title: "Approval Workflows",
              text: "Request routing, manager approvals and administrative reviews.",
            },
            {
              title: "HR Document Requests",
              text: "Employment letters, documentation and employee records.",
            },
            {
              title: "HR Notifications",
              text: "Employee communications, reminders and updates.",
            },
            {
              title: "HR Reporting",
              text: "Employee information, department records and workforce summaries.",
            },
          ],
          action: {
            label: "Explore HR Workflows",
            href: "#apply",
            variant: "green",
          },
        },
      ],
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "EMPLOYEE DIRECTORY & PROFILES",
      titleWidth: 600,
      title: "Your entire workforce, organised and easy to find",
      lead: [
        "Give HR teams one place to find employee information, review employment records and manage important documents.",
      ],
      actions: [
        {
          label: "Explore Employee Records",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ib10c48",
          title: "Search & Filter",
          text: "Find employees by name, department or role.",
        },
        {
          icon: "iedfb2b",
          title: "Employee Profiles",
          text: "Access personal and employment information.",
        },
        {
          icon: "i720570",
          title: "Documents & Records",
          text: "Keep contracts, letters and employment files organised.",
        },
        {
          icon: "i66f7a7",
          title: "Employment History",
          text: "Track important role changes and employee updates.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Employee Directory & Profiles",
        flat: false,
        badge: "Demo data",
        tabs: ["Profile", "Employment", "Documents"],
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
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "ORGANISATION & TEAM MANAGEMENT",
      chips: [
        "Departments & Teams",
        "Roles & Positions",
        "Reporting Relationships",
        "Organisation Chart",
        "Access & Permissions",
      ],
      titleWidth: 600,
      title: "A clearer view of how your organisation is structured",
      lead: [
        "Keep departments, positions and reporting relationships organised as your business grows.",
      ],
      actions: [
        {
          label: "Explore Organisation Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [],
      columns: 1,
      flip: true,
      app: {
        title: "Cavaliers OS / Organisation & Team Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Engineering", "Product", "HR", "Operations"],
        panes: [
          [
            {
              kind: "org",
              top: {
                initials: "ZM",
                color: "#0B5224",
                name: "Zainab Musa",
                role: "Head of Engineering",
              },
              reports: [
                {
                  initials: "AO",
                  color: "#55834C",
                  name: "Ada Okafor",
                  role: "Engineering",
                },
                {
                  initials: "TB",
                  color: "#C88D14",
                  name: "Tunde Bello",
                  role: "Engineering",
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David Eze",
                  role: "Engineering",
                },
              ],
            },
          ],
          [
            {
              kind: "org",
              top: {
                initials: "TB",
                color: "#0B5224",
                name: "Tunde Bello",
                role: "Head of Product",
              },
              reports: [
                {
                  initials: "AO",
                  color: "#55834C",
                  name: "Ada Okafor",
                  role: "Product",
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab Musa",
                  role: "Product",
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David Eze",
                  role: "Product",
                },
              ],
            },
          ],
          [
            {
              kind: "org",
              top: {
                initials: "DE",
                color: "#0B5224",
                name: "David Eze",
                role: "Head of HR",
              },
              reports: [
                {
                  initials: "AO",
                  color: "#55834C",
                  name: "Ada Okafor",
                  role: "HR",
                },
                {
                  initials: "TB",
                  color: "#C88D14",
                  name: "Tunde Bello",
                  role: "HR",
                },
                {
                  initials: "ZM",
                  color: "#2F5F2C",
                  name: "Zainab Musa",
                  role: "HR",
                },
              ],
            },
          ],
          [
            {
              kind: "org",
              top: {
                initials: "KM",
                color: "#0B5224",
                name: "Kofi Mensah",
                role: "Head of Operations",
              },
              reports: [
                {
                  initials: "AO",
                  color: "#55834C",
                  name: "Ada Okafor",
                  role: "Operations",
                },
                {
                  initials: "TB",
                  color: "#C88D14",
                  name: "Tunde Bello",
                  role: "Operations",
                },
                {
                  initials: "ZM",
                  color: "#2F5F2C",
                  name: "Zainab Musa",
                  role: "Operations",
                },
              ],
            },
          ],
        ],
      },
    },
    {
      type: "journey",
      footer: {
        action: {
          label: "Explore Onboarding & Offboarding",
          href: "/hr-onboarding",
          variant: "outline",
        },
      },
      tone: "cream",
      eyebrow: "EMPLOYEE LIFECYCLE MANAGEMENT",
      titleWidth: 900,
      title: "From the first day to the next career milestone",
      leadWidth: 720,
      lead: [
        "Make onboarding, employment changes and offboarding easier to manage with a connected employee record.",
      ],
      align: "center",
      tabs: [
        {
          label: "Onboard",
          num: "01",
          title: "Onboard",
          text: "Organise new-hire records and requirements.",
          chips: ["Joining documents", "Welcome checklist", "Equipment request"],
        },
        {
          label: "Manage",
          num: "02",
          title: "Manage",
          text: "Keep employee details and documents current.",
          chips: ["Record updates", "Contract renewals", "Document expiry"],
        },
        {
          label: "Develop",
          num: "03",
          title: "Develop",
          text: "Record promotions, transfers and role updates.",
          chips: ["Promotion approval", "Department transfer", "New manager"],
        },
        {
          label: "Offboard",
          num: "04",
          title: "Offboard",
          text: "Manage employee exits and documentation.",
          chips: ["Exit interview", "Asset return", "Final clearance"],
        },
      ],
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "HR DOCUMENTS & WORKFLOWS",
      titleWidth: 600,
      title: "HR requests and paperwork, without the endless follow-ups",
      lead: [
        "Keep employee documents, requests and approvals organised so your HR team can focus on more important work.",
      ],
      actions: [
        {
          label: "Explore HR Workflows",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i24cfea",
          title: "Employee Documents",
          text: "Manage contracts, letters, policies and HR files.",
        },
        {
          icon: "i496252",
          title: "HR Requests",
          text: "Organise employee enquiries and submissions.",
        },
        {
          icon: "i07e3e0",
          title: "Approval Workflows",
          text: "Manage reviews and assigned decisions.",
        },
        {
          icon: "i1056fc",
          title: "HR Notifications",
          text: "Keep employees and managers informed.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Hr Documents & Workflows",
        flat: false,
        badge: "Demo data",
        tabs: ["Pending", "Approved", "Completed"],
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
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
                  pill: {
                    text: "Approved",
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
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Leave · 3 days",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Address update",
                  pill: {
                    text: "Completed",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Equipment request",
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
      tone: "cream",
      eyebrow: "CONNECTED WORKFORCE MANAGEMENT",
      titleWidth: 900,
      title: "Employee records linked to projects and payroll",
      leadWidth: 720,
      lead: [
        "Your employee records are only part of the picture. Bring HR information closer to attendance, payroll, projects and performance through the wider Cavaliers OS WORK ecosystem.",
      ],
      align: "center",
      hub: {
        title: "Cavaliers OS",
        sub: "WORK",
      },
      nodes: [
        {
          icon: "i66f7a7",
          title: "Time & Attendance",
          text: "Manage employee working hours and attendance.",
          href: "/hr-time",
        },
        {
          icon: "i48cd29",
          title: "Leave Management",
          text: "Track time-off requests, balances and approvals.",
          href: "/hr-time",
        },
        {
          icon: "ibb9987",
          title: "Payroll & Compensation",
          text: "Organise employee earnings, deductions and compensation.",
          href: "/hr-payroll",
        },
        {
          icon: "i7ad64d",
          title: "Project & Task Management",
          text: "Connect employees to projects and assigned work.",
          href: "/hr-projects",
        },
        {
          icon: "i149ad4",
          title: "Performance Management",
          text: "Track goals, feedback and employee reviews.",
          href: "/hr-performance",
        },
        {
          icon: "icd4dbc",
          title: "Learning & Development",
          text: "Support employee skills, training and career growth.",
          href: "/hr-performance",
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
      type: "productTabs",
      footer: {
        action: {
          label: "Explore Employee Self-Service",
          href: "/hr-self-service",
          variant: "outline",
        },
      },
      tone: "white",
      eyebrow: "WORKSPACES FOR EVERY ROLE",
      titleWidth: 900,
      bare: true,
      title: "Tools for HR teams and their employees",
      leadWidth: 720,
      lead: [
        "Give HR teams, managers and employees access to the information and processes they need without unnecessary back-and-forth.",
      ],
      align: "center",
      panes: [
        {
          tab: "HR Administrator",
          num: "01",
          title: "HR administrator",
          text: "Employee records, documents, requests and approvals.",
          app: {
            title: "Cavaliers OS / HR Administrator workspace",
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
          text: "Team information, reporting relationships and assigned approvals.",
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
          tab: "Employee Self-Service",
          num: "03",
          title: "Employee self-service",
          text: "Personal records, employment information and requests.",
          app: {
            title: "Cavaliers OS / Employee Self-Service workspace",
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
        {
          tab: "Business Owner",
          num: "04",
          title: "Business owner",
          text: "Workforce structure and organisational oversight.",
          app: {
            title: "Cavaliers OS / Business Owner workspace",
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
      ],
    },
    {
      after: [{ label: "Request a Demo", href: "#apply", variant: "green" }],
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Set up your organisation",
          text: "Create your company workspace, departments and teams.",
        },
        {
          num: "02",
          title: "Add your employees",
          text: "Create employee profiles and employment records.",
        },
        {
          num: "03",
          title: "Assign roles & permissions",
          text: "Set reporting relationships and access levels.",
        },
        {
          num: "04",
          title: "Manage everyday HR",
          text: "Keep employee information, requests and processes organised.",
        },
      ],
      eyebrow: "HOW IT WORKS",
      titleWidth: 720,
      title: "Getting your people organised shouldn't be complicated",
    },
    {
      type: "split",
      tone: "white",
      titleWidth: 1240,
      title: "Questions about managing your people with Cavaliers OS",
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
            q: "What is Cavaliers OS HRIS?",
            a: [
              "A planned HR information system for managing employee records, departments, documents and everyday HR operations.",
            ],
          },
          {
            q: "Can I manage all employee records in one place?",
            a: [
              "The HRIS is designed to centralise employee profiles, employment details and documents.",
            ],
          },
          {
            q: "Can employees access their own information?",
            a: [
              "The planned Employee Self-Service Workspace will provide access to permitted records and HR requests.",
            ],
          },
          {
            q: "Can I manage departments and reporting lines?",
            a: [
              "Department management, reporting relationships and organisation charts are part of the proposed functionality.",
            ],
          },
          {
            q: "Does Cavaliers OS support onboarding and offboarding?",
            a: ["Employee onboarding and offboarding are planned as connected solutions."],
          },
          {
            q: "Can I manage payroll and attendance too?",
            a: [
              "Payroll and attendance are separate products within the wider Cavaliers OS workforce ecosystem.",
            ],
          },
          {
            q: "Does Cavaliers OS support role-based permissions?",
            a: [
              "Role-based access is planned for business owners, HR administrators, managers and employees.",
            ],
          },
          {
            q: "Can employee records connect with project management?",
            a: [
              "Connecting employee records with project assignments, tasks and performance is part of the planned WORK ecosystem.",
            ],
          },
          {
            q: "Can I store employee documents securely?",
            a: [
              "Document storage with permission-based access is part of the proposed employee records functionality.",
            ],
          },
          {
            q: "Can I import our existing employee data?",
            a: [
              "Data import options will be confirmed during onboarding, based on your current HR records.",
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
      title: "Let's make managing your people easier",
      lead: ["Tell us about your organisation and the HR challenges you'd like to solve."],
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
                label: "Hr solutions of interest",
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
      title: "Give your people a better way to work with HR",
      lead: [
        "Bring employee records, departments, documents and everyday HR operations together in one organised workspace.",
      ],
      actions: [
        {
          label: "Request a Demo",
          href: "#apply",
          variant: "yellow",
        },
        {
          label: "Explore Workforce Solutions",
          href: "/hr",
          variant: "ghost",
        },
      ],
    },
  ],
};
