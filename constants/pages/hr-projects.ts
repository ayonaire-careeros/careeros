import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-projects",
  template: "hr-feature",
  title: "Project & Task Management",
  description:
    "Plan projects, assign tasks, manage deadlines and track progress with one connected workspace built to help teams deliver their best work.",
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
          label: "Project & Task Management",
        },
      ],
      eyebrow: "PROJECT & TASK MANAGEMENT SOFTWARE",
      title: "Keep your projects moving and your teams working together",
      lead: "Plan projects, assign tasks, manage deadlines and track progress with one connected workspace built to help teams deliver their best work.",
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
        title: "Cavaliers OS / Project & Task Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Board", "Timeline", "Workload"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Progress",
                  value: "64%",
                  delta: "",
                },
                {
                  label: "Open tasks",
                  value: "18",
                  delta: "",
                },
                {
                  label: "Due this week",
                  value: "5",
                  delta: "",
                },
              ],
            },
            {
              kind: "bars",
              items: [
                {
                  label: "Website relaunch",
                  value: "64%",
                  percent: 64,
                },
                {
                  label: "Payroll rollout",
                  value: "38%",
                  percent: 38,
                },
                {
                  label: "Q3 hiring",
                  value: "81%",
                  percent: 81,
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
          [
            {
              kind: "bars",
              items: [
                {
                  label: "Ada Okafor",
                  value: "92%",
                  percent: 92,
                },
                {
                  label: "Tunde Bello",
                  value: "64%",
                  percent: 64,
                },
                {
                  label: "Zainab Musa",
                  value: "78%",
                  percent: 78,
                },
                {
                  label: "David Eze",
                  value: "40%",
                  percent: 40,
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
          icon: "i149ad4",
          title: "Clarity for everyone",
          tint: true,
          text: "Keep priorities, deadlines and responsibilities visible.",
        },
        {
          icon: "i893406",
          title: "Better team coordination",
          tint: true,
          text: "Connect conversations, files and updates to the work.",
        },
        {
          icon: "ia1aaca",
          title: "More control over delivery",
          tint: true,
          text: "Spot delays, monitor progress and keep projects on track.",
        },
      ],
      eyebrow: "THE VALUE",
      titleWidth: 900,
      title: "Keep everyone working on the same priorities",
      leadWidth: 720,
      lead: [
        "Bring project plans, team responsibilities and everyday work together so everyone stays focused on what needs to get done.",
      ],
      align: "center",
      id: "features",
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "PROJECT MANAGEMENT",
      titleWidth: 600,
      title: "From the first plan to the final deliverable",
      lead: [
        "Give project managers a clearer way to organise work, coordinate resources and keep deliverables moving.",
      ],
      actions: [
        {
          label: "Explore Project Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Project Planning & Organisation",
          text: "Structure projects into phases, milestones and deliverables.",
        },
        {
          icon: "i2f6721",
          title: "Project Timelines",
          text: "Plan schedules, deadlines and dependencies.",
        },
        {
          icon: "i2f6721",
          title: "Project Ownership & Responsibilities",
          text: "Assign project leads, team members and responsibilities.",
        },
        {
          icon: "i2f6721",
          title: "Milestone Tracking",
          text: "Monitor important deliverables and project progress.",
        },
        {
          icon: "i2f6721",
          title: "Project Reporting",
          text: "Get visibility into project status, outstanding work and potential delays.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Project Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Timeline", "Milestones"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Progress",
                  value: "64%",
                  delta: "",
                },
                {
                  label: "Open tasks",
                  value: "18",
                  delta: "",
                },
                {
                  label: "Due this week",
                  value: "5",
                  delta: "",
                },
              ],
            },
            {
              kind: "bars",
              items: [
                {
                  label: "Website relaunch",
                  value: "64%",
                  percent: 64,
                },
                {
                  label: "Payroll rollout",
                  value: "38%",
                  percent: 38,
                },
                {
                  label: "Q3 hiring",
                  value: "81%",
                  percent: 81,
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
          [
            {
              kind: "checklist",
              items: [
                {
                  text: "Discovery complete",
                  done: true,
                },
                {
                  text: "Designs approved",
                  done: true,
                },
                {
                  text: "Beta release",
                  done: false,
                },
                {
                  text: "Public launch",
                  done: false,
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
      eyebrow: "TASK MANAGEMENT",
      titleWidth: 600,
      title: "Make it clear what needs to be done, who owns it and when it's due",
      lead: [
        "Turn project plans into manageable tasks with clear priorities, responsibilities and deadlines.",
      ],
      actions: [
        {
          label: "Explore Task Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Task Creation & Assignment",
          text: "Create tasks and assign responsibilities to team members.",
        },
        {
          icon: "i2f6721",
          title: "Priorities & Deadlines",
          text: "Organise work by urgency and due date.",
        },
        {
          icon: "i2f6721",
          title: "Subtasks & Checklists",
          text: "Break larger assignments into manageable activities.",
        },
        {
          icon: "i2f6721",
          title: "Task Status & Progress",
          text: "Track work from assignment through completion.",
        },
        {
          icon: "i2f6721",
          title: "Task Comments & Attachments",
          text: "Keep discussions and supporting files close to the task.",
        },
        {
          icon: "i2f6721",
          title: "Recurring Tasks",
          text: "Organise work that needs to happen regularly.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Task Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Board", "List"],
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
        ],
      },
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "TEAM COLLABORATION & WORKSPACES",
      titleWidth: 600,
      title: "Keep the conversation close to the work",
      lead: [
        "Give teams a shared place to collaborate, exchange information and stay informed without losing important updates across multiple channels.",
      ],
      actions: [
        {
          label: "Explore Team Collaboration",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Team Workspaces",
          text: "Organise shared work around projects and teams.",
        },
        {
          icon: "i2f6721",
          title: "Project Discussions",
          text: "Keep conversations connected to relevant projects.",
        },
        {
          icon: "i2f6721",
          title: "Comments & Mentions",
          text: "Collaborate directly on assigned tasks.",
        },
        {
          icon: "i2f6721",
          title: "Files & Attachments",
          text: "Keep supporting documents accessible within the workspace.",
        },
        {
          icon: "i2f6721",
          title: "Activity Updates",
          text: "Stay informed about task changes and project progress.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Team Collaboration & Workspaces",
        flat: false,
        badge: "Demo data",
        tabs: ["Discussion", "Files", "Activity"],
        panes: [
          [
            {
              kind: "chat",
              messages: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  name: "Ada",
                  text: "Can we move the launch review to Thursday?",
                  me: false,
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  name: "Tunde",
                  text: "Works for me. @Ada can you share the final designs?",
                  me: true,
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab",
                  text: "Uploaded to the project files 👍",
                  me: false,
                },
              ],
            },
          ],
          [
            {
              kind: "docs",
              items: [
                {
                  label: "Launch brief.pdf",
                  state: "2.1 MB",
                },
                {
                  label: "Wireframes.fig",
                  state: "Figma",
                },
                {
                  label: "Budget.xlsx",
                  state: "88 KB",
                },
              ],
            },
          ],
          [
            {
              kind: "feed",
              items: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Zainab moved “API auth” to Done",
                  sub: "10 min ago",
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde commented on “Launch plan”",
                  sub: "1 h ago",
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Ada uploaded Wireframes.fig",
                  sub: "3 h ago",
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
      eyebrow: "TIME TRACKING & TEAM WORKLOAD",
      titleWidth: 600,
      title: "Understand where your team's time goes",
      lead: [
        "Get a clearer picture of how work is distributed, how time is spent and where your team may need additional support.",
      ],
      actions: [
        {
          label: "Explore Time Tracking",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i7ad64d",
          title: "Time Tracking",
          text: "Record time spent on tasks and projects.",
        },
        {
          icon: "i44f264",
          title: "Employee Timesheets",
          text: "Organise work hours and time entries.",
        },
        {
          icon: "i149ad4",
          title: "Project Time Reports",
          text: "Review recorded time across projects.",
        },
        {
          icon: "i471246",
          title: "Team Workload Visibility",
          text: "See how work is distributed among team members.",
        },
        {
          icon: "i07e3e0",
          title: "Timesheet Reviews & Approvals",
          text: "Manage submitted time records and approvals.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Time Tracking & Team Workload",
        flat: false,
        badge: "Demo data",
        tabs: ["Workload", "Timesheets"],
        panes: [
          [
            {
              kind: "bars",
              items: [
                {
                  label: "Ada Okafor",
                  value: "92%",
                  percent: 92,
                },
                {
                  label: "Tunde Bello",
                  value: "64%",
                  percent: 64,
                },
                {
                  label: "Zainab Musa",
                  value: "78%",
                  percent: 78,
                },
                {
                  label: "David Eze",
                  value: "40%",
                  percent: 40,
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
                  sub: "Week 28 · 40 hrs",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Week 28 · 38 hrs",
                  pill: {
                    text: "Submitted",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Week 28 · 42 hrs",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "Week 28 · 36 hrs",
                  pill: {
                    text: "Approved",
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
      eyebrow: "CONNECTED PEOPLE & WORK MANAGEMENT",
      titleWidth: 900,
      title: "Your projects shouldn't be disconnected from your people",
      leadWidth: 720,
      lead: [
        "Bring employee information, team responsibilities and project activities closer together with the wider Cavaliers OS WORK ecosystem.",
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
          text: "Connect project assignments with employee profiles and teams.",
          href: "/hr-employee",
        },
        {
          icon: "i4e18c9",
          title: "Time, Attendance & Leave",
          text: "Plan work with better visibility into employee availability.",
          href: "/hr-time",
        },
        {
          icon: "i7595b6",
          title: "Employee Performance Management",
          text: "Connect relevant work outcomes to employee goals and reviews.",
          href: "/hr-performance",
        },
        {
          icon: "i2554ca",
          title: "Employee & Manager Workspaces",
          text: "Give team members access to their tasks and responsibilities.",
          href: "/hr-self-service",
        },
        {
          icon: "i149ad4",
          title: "Workforce Analytics",
          text: "Bring project activities and workforce information into clearer view.",
          href: "/hr",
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
      type: "productTabs",
      bare: true,
      tone: "cream",
      eyebrow: "BUILT FOR THE WAY YOUR TEAMS WORK",
      titleWidth: 900,
      title: "A workspace that fits your work, not the other way around",
      leadWidth: 720,
      lead: [
        "From internal operations to client delivery, organise work around the needs of your team.",
      ],
      align: "center",
      panes: [
        {
          tab: "Business & Operations",
          num: "01",
          title: "Business & operations",
          text: "Coordinate internal activities, recurring work and operational projects.",
          app: {
            title: "Cavaliers OS / Business & Operations workspace",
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
          tab: "Project Managers",
          num: "02",
          title: "Project managers",
          text: "Manage project plans, dependencies, deadlines and delivery.",
          app: {
            title: "Cavaliers OS / Project Managers workspace",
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
          tab: "Agencies & Client Teams",
          num: "03",
          title: "Agencies & client teams",
          text: "Organise client projects, deliverables and team responsibilities.",
          app: {
            title: "Cavaliers OS / Agencies & Client Teams workspace",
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
          tab: "Product & Engineering",
          num: "04",
          title: "Product & engineering",
          text: "Manage development tasks, milestones and cross-functional work.",
          app: {
            title: "Cavaliers OS / Product & Engineering workspace",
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
          tab: "HR & People Teams",
          num: "05",
          title: "HR & people teams",
          text: "Coordinate onboarding activities, internal initiatives and employee-related projects.",
          app: {
            title: "Cavaliers OS / HR & People Teams workspace",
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
      ],
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about project & task management",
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
            q: "What is Cavaliers OS Project & Task Management?",
            a: [
              "A planned workspace for organising projects, assigning tasks, tracking deadlines and coordinating team activities.",
            ],
          },
          {
            q: "Can I manage multiple projects?",
            a: [
              "The proposed platform supports organising multiple projects, each with its own tasks, team members and progress information.",
            ],
          },
          {
            q: "Can employees view their assigned tasks?",
            a: [
              "The planned employee workspace allows team members to view relevant assignments, deadlines and task progress.",
            ],
          },
          {
            q: "Does Cavaliers OS support Kanban boards?",
            a: [
              "Kanban-style task boards are included in the proposed task management experience.",
            ],
          },
          {
            q: "Can I create subtasks and recurring tasks?",
            a: ["Both are included in the planned task management capabilities."],
          },
          {
            q: "Can I track employee time on projects?",
            a: [
              "The proposed time-tracking module supports work-hour entries, timesheets and project time reporting.",
            ],
          },
          {
            q: "Can different departments collaborate on projects?",
            a: [
              "Shared project workspaces are designed to support cross-functional teams and assigned collaborators.",
            ],
          },
          {
            q: "Does project management connect with other Cavaliers OS products?",
            a: [
              "The platform is designed to connect relevant project information with HRIS, employee workspaces, attendance and performance management.",
            ],
          },
          {
            q: "Can I invite clients or external collaborators?",
            a: [
              "Guest access for clients and external collaborators is being considered for the project workspace and will be confirmed before launch.",
            ],
          },
          {
            q: "Can I see projects on a timeline?",
            a: [
              "Timeline views with milestones and dependencies are part of the proposed project planning experience.",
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
        "Explore the project and task management experience.",
        "Discuss your team's workflows and challenges.",
        "Understand the proposed setup and implementation options.",
      ],
      titleWidth: 560,
      title: "See how Cavaliers OS can help your team work better",
      lead: [
        "Explore a more connected way to organise projects, manage responsibilities and deliver work.",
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
                  "Project Management",
                  "Task Management",
                  "Team Collaboration",
                  "Time Tracking",
                  "Complete WORK Suite",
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
      title: "Give your team a better way to get work done",
      lead: [
        "Bring clarity to your projects, accountability to your tasks and better coordination to your teams.",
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
