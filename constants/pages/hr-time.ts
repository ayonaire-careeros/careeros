import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-time",
  template: "hr-feature",
  title: "Time, Attendance & Leave",
  description:
    "Track employee attendance, manage work schedules and simplify leave requests with connected workforce management software built for modern businesses.",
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
          label: "Time, Attendance & Leave",
        },
      ],
      eyebrow: "TIME, ATTENDANCE & LEAVE MANAGEMENT SOFTWARE",
      title: "One place to manage attendance, working hours and time off",
      lead: "Track employee attendance, manage work schedules and simplify leave requests with connected workforce management software built for modern businesses.",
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
        title: "Cavaliers OS / Time, Attendance & Leave",
        flat: false,
        badge: "Demo data",
        tabs: ["Attendance", "Work Schedules", "Leave Requests"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Present",
                  value: "2",
                  delta: "",
                },
                {
                  label: "Late",
                  value: "1",
                  delta: "",
                },
                {
                  label: "On Leave",
                  value: "1",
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
                  sub: "Design · 8:56 AM – 5:02 PM",
                  pill: {
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product · 9:18 AM – 5:10 PM",
                  pill: {
                    text: "Late",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Engineering · 9:02 AM – —",
                  pill: {
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "People · — – —",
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
              kind: "schedule",
              days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  name: "Ada",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  name: "Tunde",
                  cells: [
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                  ],
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                  ],
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David",
                  cells: [
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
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
                  initials: "AO",
                  color: "#0B5224",
                  title: "Ada Okafor",
                  sub: "Annual leave · 3 days",
                  pill: {
                    text: "Pending",
                    tone: "y",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Annual leave · 3 days",
                  pill: {
                    text: "Approved",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Annual leave · 3 days",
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
          icon: "i66f7a7",
          title: "Better attendance visibility",
          tint: true,
          text: "Know who's working, absent or on leave.",
        },
        {
          icon: "i48cd29",
          title: "Easier leave management",
          tint: true,
          text: "Keep requests, balances and approvals organised.",
        },
        {
          icon: "i7f7c37",
          title: "Less HR administration",
          tint: true,
          text: "Reduce manual records and repetitive processes.",
        },
      ],
      eyebrow: "LESS ADMIN. MORE VISIBILITY.",
      titleWidth: 900,
      title: "Attendance and leave that tracks itself",
      leadWidth: 720,
      lead: [
        "Give HR teams and managers a simpler way to manage working hours, employee availability and time-off requests without spreadsheets or manual follow-ups.",
      ],
      align: "center",
    },
    {
      type: "productTabs",
      id: "features",
      tone: "white",
      eyebrow: "EXPLORE THE SOLUTIONS",
      titleWidth: 900,
      title: "Time, attendance and leave in one place",
      leadWidth: 720,
      lead: [
        "From daily attendance to planned time off, keep employee schedules and time records organised.",
      ],
      align: "center",
      panes: [
        {
          tab: "Time & Attendance",
          num: "01 · Time & Attendance",
          title: "A clearer view of every workday",
          text: "Keep attendance records accurate and give managers better visibility into employee working hours.",
          app: {
            title: "Cavaliers OS / Time & Attendance",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "kpis",
                  items: [
                    {
                      label: "Present",
                      value: "2",
                      delta: "",
                    },
                    {
                      label: "Late",
                      value: "1",
                      delta: "",
                    },
                    {
                      label: "On Leave",
                      value: "1",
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
                      sub: "Design · 8:56 AM – 5:02 PM",
                      pill: {
                        text: "Present",
                        tone: "g",
                      },
                    },
                    {
                      initials: "TB",
                      color: "#55834C",
                      title: "Tunde Bello",
                      sub: "Product · 9:18 AM – 5:10 PM",
                      pill: {
                        text: "Late",
                        tone: "y",
                      },
                    },
                    {
                      initials: "ZM",
                      color: "#C88D14",
                      title: "Zainab Musa",
                      sub: "Engineering · 9:02 AM – —",
                      pill: {
                        text: "Present",
                        tone: "g",
                      },
                    },
                    {
                      initials: "DE",
                      color: "#2F5F2C",
                      title: "David Eze",
                      sub: "People · — – —",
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
              title: "Employee Clock-In & Clock-Out",
              text: "Record employee start and end times.",
            },
            {
              title: "Attendance Records",
              text: "Track attendance, absences and workday history.",
            },
            {
              title: "Working Hours Management",
              text: "Monitor scheduled and recorded work hours.",
            },
            {
              title: "Late Arrivals & Early Departures",
              text: "Identify attendance exceptions and irregularities.",
            },
            {
              title: "Attendance Reports",
              text: "Review employee attendance information and trends.",
            },
          ],
          action: {
            label: "Explore Attendance Management",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Work Schedules",
          num: "02 · Work Schedules",
          title: "Keep work schedules organised as your team grows",
          text: "Plan employee working hours, coordinate shifts and make schedules easier to manage.",
          app: {
            title: "Cavaliers OS / Work Schedules",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
              [
                {
                  kind: "schedule",
                  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                  rows: [
                    {
                      initials: "AO",
                      color: "#0B5224",
                      name: "Ada",
                      cells: [
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 0,
                          text: "",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                      ],
                    },
                    {
                      initials: "TB",
                      color: "#55834C",
                      name: "Tunde",
                      cells: [
                        {
                          shift: 2,
                          text: "PM",
                        },
                        {
                          shift: 2,
                          text: "PM",
                        },
                        {
                          shift: 2,
                          text: "PM",
                        },
                        {
                          shift: 0,
                          text: "",
                        },
                        {
                          shift: 0,
                          text: "",
                        },
                      ],
                    },
                    {
                      initials: "ZM",
                      color: "#C88D14",
                      name: "Zainab",
                      cells: [
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 0,
                          text: "",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 2,
                          text: "PM",
                        },
                      ],
                    },
                    {
                      initials: "DE",
                      color: "#2F5F2C",
                      name: "David",
                      cells: [
                        {
                          shift: 0,
                          text: "",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                        {
                          shift: 1,
                          text: "AM",
                        },
                      ],
                    },
                  ],
                },
              ],
            ],
          },
          solutions: [
            {
              title: "Work Schedule Management",
              text: "Set employee working days and hours.",
            },
            {
              title: "Shift Scheduling",
              text: "Organise employee shifts and shift assignments.",
            },
            {
              title: "Employee Availability",
              text: "View scheduled work and employee availability.",
            },
            {
              title: "Schedule Changes",
              text: "Manage updates to assigned working schedules.",
            },
            {
              title: "Team Schedule Overview",
              text: "See work schedules across teams and departments.",
            },
          ],
          action: {
            label: "Explore Work Scheduling",
            href: "#apply",
            variant: "green",
          },
        },
        {
          tab: "Leave & Absence",
          num: "03 · Leave & Absence",
          title: "Make time-off requests easier for everyone",
          text: "Give employees a simpler way to request leave while helping managers keep teams organised.",
          app: {
            title: "Cavaliers OS / Leave & Absence",
            flat: true,
            badge: "Demo data",
            tabs: [],
            panes: [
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
          solutions: [
            {
              title: "Leave Requests",
              text: "Employees submit and track time-off requests.",
            },
            {
              title: "Leave Balances",
              text: "View available, used and remaining leave.",
            },
            {
              title: "Leave Policies & Entitlements",
              text: "Define leave types and employee allowances.",
            },
            {
              title: "Leave Approval Workflows",
              text: "Managers review, approve or decline requests.",
            },
            {
              title: "Absence Tracking",
              text: "Maintain records of employee absences.",
            },
            {
              title: "Team Leave Calendar",
              text: "View approved time off across teams.",
            },
          ],
          action: {
            label: "Explore Leave Management",
            href: "#apply",
            variant: "green",
          },
        },
      ],
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "ATTENDANCE MANAGEMENT",
      titleWidth: 600,
      title: "Know who's working without chasing attendance records",
      lead: [
        "Get a clearer picture of employee attendance, work hours and exceptions from one organised workspace.",
      ],
      actions: [
        {
          label: "Explore Time & Attendance",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i4e18c9",
          title: "Daily Attendance",
          text: "View employee attendance for each workday.",
        },
        {
          icon: "i44f264",
          title: "Working Hours",
          text: "Compare scheduled and recorded hours.",
        },
        {
          icon: "ic2e545",
          title: "Attendance Exceptions",
          text: "Identify late arrivals, absences and missed entries.",
        },
        {
          icon: "i66f7a7",
          title: "Attendance History",
          text: "Review previous attendance records.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Attendance Management",
        flat: false,
        badge: "Demo data",
        tabs: ["All", "Present", "Late", "On Leave"],
        panes: [
          [
            {
              kind: "kpis",
              items: [
                {
                  label: "Present",
                  value: "2",
                  delta: "",
                },
                {
                  label: "Late",
                  value: "1",
                  delta: "",
                },
                {
                  label: "On Leave",
                  value: "1",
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
                  sub: "Design · 8:56 AM – 5:02 PM",
                  pill: {
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Tunde Bello",
                  sub: "Product · 9:18 AM – 5:10 PM",
                  pill: {
                    text: "Late",
                    tone: "y",
                  },
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Zainab Musa",
                  sub: "Engineering · 9:02 AM – —",
                  pill: {
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "David Eze",
                  sub: "People · — – —",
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
              kind: "kpis",
              items: [
                {
                  label: "Present",
                  value: "2",
                  delta: "",
                },
                {
                  label: "Late",
                  value: "1",
                  delta: "",
                },
                {
                  label: "On Leave",
                  value: "1",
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
                  sub: "Design · 8:56 AM – 5:02 PM",
                  pill: {
                    text: "Present",
                    tone: "g",
                  },
                },
                {
                  initials: "ZM",
                  color: "#55834C",
                  title: "Zainab Musa",
                  sub: "Engineering · 9:02 AM – —",
                  pill: {
                    text: "Present",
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
                  label: "Present",
                  value: "2",
                  delta: "",
                },
                {
                  label: "Late",
                  value: "1",
                  delta: "",
                },
                {
                  label: "On Leave",
                  value: "1",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "TB",
                  color: "#0B5224",
                  title: "Tunde Bello",
                  sub: "Product · 9:18 AM – 5:10 PM",
                  pill: {
                    text: "Late",
                    tone: "y",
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
                  label: "Present",
                  value: "2",
                  delta: "",
                },
                {
                  label: "Late",
                  value: "1",
                  delta: "",
                },
                {
                  label: "On Leave",
                  value: "1",
                  delta: "",
                },
              ],
            },
            {
              kind: "list",
              rows: [
                {
                  initials: "DE",
                  color: "#0B5224",
                  title: "David Eze",
                  sub: "People · — – —",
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
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "LEAVE MANAGEMENT",
      titleWidth: 600,
      title: "Time off should be easy to request and easier to manage",
      lead: [
        "Put employees in control of their leave requests while giving managers the information they need to plan ahead.",
      ],
      actions: [
        {
          label: "Explore Leave Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i496252",
          title: "For Employees",
          text: "Request leave and check available balances.",
        },
        {
          icon: "i893406",
          title: "For Managers",
          text: "Review requests and understand team availability.",
        },
        {
          icon: "i0177c0",
          title: "For HR Teams",
          text: "Manage leave policies, entitlements and records.",
        },
      ],
      columns: 1,
      flip: true,
      app: {
        title: "Cavaliers OS / Leave Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Employee View", "Manager View"],
        panes: [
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
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "WORK SCHEDULES",
      titleWidth: 600,
      title: "A better way to plan work around your people",
      lead: [
        "Keep shifts, working days and team availability organised so everyone knows when they're expected to work.",
      ],
      actions: [
        {
          label: "Explore Work Scheduling",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Employee Schedules",
          text: "Manage assigned working days and hours.",
        },
        {
          icon: "i2f6721",
          title: "Shift Assignments",
          text: "Coordinate schedules across employees and teams.",
        },
        {
          icon: "i2f6721",
          title: "Schedule Visibility",
          text: "Give managers and employees a clearer view of working arrangements.",
        },
        {
          icon: "i2f6721",
          title: "Schedule Updates",
          text: "Keep changes organised and easy to follow.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Work Schedules",
        flat: false,
        badge: "Demo data",
        tabs: ["This Week", "Next Week"],
        panes: [
          [
            {
              kind: "schedule",
              days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  name: "Ada",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  name: "Tunde",
                  cells: [
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                  ],
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                  ],
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David",
                  cells: [
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
              ],
            },
          ],
          [
            {
              kind: "schedule",
              days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  name: "Ada",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  name: "Tunde",
                  cells: [
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                  ],
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab",
                  cells: [
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                  ],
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
      eyebrow: "EMPLOYEE SELF-SERVICE",
      chips: [
        "Clock In & Out",
        "Attendance History",
        "Request Time Off",
        "Leave Balances",
        "Work Schedules",
      ],
      titleWidth: 600,
      title: "Give employees more control over their workday",
      lead: [
        "Let employees manage routine attendance and leave activities without depending on HR for every update.",
      ],
      actions: [
        {
          label: "Explore Employee Self-Service",
          href: "/hr-self-service",
          variant: "green",
        },
      ],
      features: [],
      columns: 1,
      flip: true,
      app: {
        title: "Cavaliers OS / Employee Self-Service",
        flat: false,
        badge: "Demo data",
        tabs: ["Attendance", "Leave", "Schedule"],
        panes: [
          [
            {
              kind: "phone",
              widgets: [
                {
                  kind: "phoneHead",
                  small: "Today",
                  value: "Clocked in 8:56",
                  text: "Lagos office",
                },
                {
                  kind: "button",
                  text: "Clock out",
                },
                {
                  kind: "lines",
                  rows: [
                    {
                      label: "This week",
                      value: "32 h",
                      total: false,
                    },
                    {
                      label: "Late arrivals",
                      value: "0",
                      total: false,
                    },
                  ],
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
          [
            {
              kind: "schedule",
              days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              rows: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  name: "Ada",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  name: "Tunde",
                  cells: [
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                  ],
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  name: "Zainab",
                  cells: [
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 2,
                      text: "PM",
                    },
                  ],
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  name: "David",
                  cells: [
                    {
                      shift: 0,
                      text: "",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                    {
                      shift: 1,
                      text: "AM",
                    },
                  ],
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
      eyebrow: "CONNECTED WORKFORCE OPERATIONS",
      titleWidth: 900,
      title: "Attendance and leave data that works across your business",
      leadWidth: 720,
      lead: [
        "Bring employee time information closer to the HR and workforce processes that depend on it.",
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
          text: "Keep attendance and leave records connected to employee profiles.",
          href: "/hr-employee",
        },
        {
          icon: "ibb9987",
          title: "Payroll & Compensation",
          text: "Make relevant time and absence information available for payroll workflows.",
          href: "/hr-payroll",
        },
        {
          icon: "i7ad64d",
          title: "Project & Task Management",
          text: "Help managers plan work around team availability.",
          href: "/hr-projects",
        },
        {
          icon: "i91feca",
          title: "HR Workflows & Approvals",
          text: "Coordinate leave requests and attendance-related reviews.",
          href: "/hr-employee",
        },
        {
          icon: "i149ad4",
          title: "Workforce Analytics",
          text: "Understand attendance patterns and absence trends.",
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
      after: [{ label: "Request a Demo", href: "#apply", variant: "green" }],
      type: "steps",
      tone: "white",
      steps: [
        {
          num: "01",
          title: "Set up your policies",
          text: "Define work schedules, attendance rules and leave entitlements.",
        },
        {
          num: "02",
          title: "Add your employees",
          text: "Connect employees to their teams, shifts and work arrangements.",
        },
        {
          num: "03",
          title: "Track time & requests",
          text: "Manage attendance records, schedules and leave submissions.",
        },
        {
          num: "04",
          title: "Review & approve",
          text: "Keep employee time information accurate and up to date.",
        },
      ],
      eyebrow: "HOW IT WORKS",
      titleWidth: 720,
      title: "Managing employee time doesn't have to be complicated",
    },
    {
      type: "split",
      tone: "cream",
      titleWidth: 1240,
      title: "Questions about attendance and leave management",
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
            q: "What is Cavaliers OS Time, Attendance & Leave Management?",
            a: [
              "A planned workforce solution for managing employee working hours, attendance records, schedules and time-off requests.",
            ],
          },
          {
            q: "Can employees clock in and out?",
            a: [
              "Employee clock-in and clock-out functionality is part of the proposed attendance solution.",
            ],
          },
          {
            q: "Can I manage employees working different shifts?",
            a: ["Work schedules and shift assignments are included in the planned functionality."],
          },
          {
            q: "Can employees request leave online?",
            a: [
              "The planned self-service workspace allows employees to submit leave requests and check their status.",
            ],
          },
          {
            q: "Can managers approve leave requests?",
            a: [
              "Yes. Leave approval workflows are designed to support manager reviews and decisions.",
            ],
          },
          {
            q: "Can HR manage different leave policies?",
            a: ["The proposed solution includes leave types, balances and employee entitlements."],
          },
          {
            q: "Can attendance information support payroll?",
            a: [
              "Relevant attendance and absence information is intended to connect with the wider payroll workflow, subject to supported configurations.",
            ],
          },
          {
            q: "Does the platform support remote and hybrid teams?",
            a: [
              "The solution is designed for different work arrangements. Attendance verification methods and location-related features depend on implementation.",
            ],
          },
          {
            q: "Can we set public holidays by country?",
            a: [
              "Holiday calendars and location-based leave rules are part of the proposed leave policy settings.",
            ],
          },
          {
            q: "Can managers see who is off before approving leave?",
            a: [
              "The planned team leave calendar shows approved time off so managers can check availability before deciding.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      eyebrow: "REQUEST A DEMO",
      points: [
        "Explore the relevant product capabilities.",
        "Discuss your organisation’s workforce needs.",
        "Understand the proposed implementation options.",
      ],
      titleWidth: 560,
      title: "See time and attendance with your team",
      lead: [
        "Tell us about your organisation and the attendance or leave processes you'd like to improve.",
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
      title: "Make attendance and leave management easier for everyone",
      lead: [
        "Spend less time managing records and requests, and give your people a more organised way to manage their working time.",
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
