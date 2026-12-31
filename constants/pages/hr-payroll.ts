import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-payroll",
  template: "hr-feature",
  title: "Payroll & Compensation",
  description:
    "Manage salaries, allowances, deductions and payroll approvals in one place, with less manual work and greater confidence in every payroll run.",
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
          label: "Payroll & Compensation",
        },
      ],
      eyebrow: "PAYROLL & COMPENSATION MANAGEMENT SOFTWARE",
      title: "Payroll that takes the hard work off your hands",
      lead: "Manage salaries, allowances, deductions and payroll approvals in one place, with less manual work and greater confidence in every payroll run.",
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
        title: "Cavaliers OS / Payroll & Compensation",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Payroll Runs", "Compensation", "Reports"],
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
              kind: "table",
              head: ["Employee", "Gross", "Allow.", "Deduct.", "Net"],
              rows: [
                [
                  {
                    text: "Ada Okafor",
                    avatar: {
                      initials: "AO",
                      color: "#0B5224",
                    },
                    bold: true,
                  },
                  {
                    text: "₦520,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦160,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦67,600",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦612,400",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Zainab Musa",
                    avatar: {
                      initials: "ZM",
                      color: "#55834C",
                    },
                    bold: true,
                  },
                  {
                    text: "₦610,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦180,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦81,200",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦708,800",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Kofi Mensah",
                    avatar: {
                      initials: "KM",
                      color: "#C88D14",
                    },
                    bold: true,
                  },
                  {
                    text: "₦450,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦120,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦58,900",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦511,100",
                    avatar: null,
                    bold: true,
                  },
                ],
              ],
            },
          ],
          [
            {
              kind: "profile",
              initials: "AO",
              color: "#0B5224",
              name: "Ada Okafor",
              sub: "Product Designer · Grade P3",
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Base salary",
                  value: "₦520,000",
                  total: false,
                },
                {
                  label: "Housing allowance",
                  value: "₦100,000",
                  total: false,
                },
                {
                  label: "Transport allowance",
                  value: "₦60,000",
                  total: false,
                },
                {
                  label: "Deductions",
                  value: "−₦67,600",
                  total: false,
                },
                {
                  label: "Net pay",
                  value: "₦612,400",
                  total: true,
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
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "ia1aaca",
          title: "Less manual work",
          tint: true,
          text: "Reduce repetitive calculations, spreadsheets and administrative tasks.",
        },
        {
          icon: "ibb9987",
          title: "Greater payroll accuracy",
          tint: true,
          text: "Keep salaries, allowances, deductions and adjustments organised.",
        },
        {
          icon: "iecd9a7",
          title: "Better financial control",
          tint: true,
          text: "Review payroll costs and approvals before closing each cycle.",
        },
      ],
      eyebrow: "WHY CAVALIERS OS",
      titleWidth: 900,
      title: "Spend less time preparing payroll and more time running your business",
      leadWidth: 720,
      lead: [
        "Simplify payroll calculations, reduce repetitive administration and keep employee pay information organised in one place.",
      ],
      align: "center",
      id: "features",
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "PAYROLL PROCESSING & AUTOMATION",
      titleWidth: 600,
      title: "How payroll works in Cavaliers OS",
      lead: [
        "From salary calculations to final approvals, manage your payroll cycle with fewer spreadsheets and less back-and-forth.",
      ],
      actions: [
        {
          label: "Explore Payroll Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Automated Payroll Calculations",
          text: "Calculate gross earnings, configured deductions and net salaries.",
        },
        {
          icon: "i7ad64d",
          title: "Flexible Payroll Schedules",
          text: "Manage monthly, biweekly and other recurring payroll cycles.",
        },
        {
          icon: "ib0acdb",
          title: "Allowances & Deductions",
          text: "Include recurring allowances, bonuses and authorised deductions.",
        },
        {
          icon: "i44f264",
          title: "Prorated Salary Calculations",
          text: "Account for applicable salary adjustments during partial pay periods.",
        },
        {
          icon: "i07e3e0",
          title: "Payroll Review & Approval",
          text: "Review calculations and approve payroll before finalisation.",
        },
        {
          icon: "i66f7a7",
          title: "Payroll History & Records",
          text: "Keep previous payroll runs, adjustments and relevant records accessible.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Payroll Processing & Automation",
        flat: false,
        badge: "Demo data",
        tabs: ["Prepare", "Review", "Approve"],
        panes: [
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Prepare",
                  state: "on",
                },
                {
                  label: "Review",
                  state: "todo",
                },
                {
                  label: "Approve",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Amara Nwosu",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Prepared",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
            {
              kind: "table",
              head: ["Employee", "Gross", "Allow.", "Deduct.", "Net"],
              rows: [
                [
                  {
                    text: "Ada Okafor",
                    avatar: {
                      initials: "AO",
                      color: "#0B5224",
                    },
                    bold: true,
                  },
                  {
                    text: "₦520,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦160,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦67,600",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦612,400",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Zainab Musa",
                    avatar: {
                      initials: "ZM",
                      color: "#55834C",
                    },
                    bold: true,
                  },
                  {
                    text: "₦610,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦180,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦81,200",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦708,800",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Kofi Mensah",
                    avatar: {
                      initials: "KM",
                      color: "#C88D14",
                    },
                    bold: true,
                  },
                  {
                    text: "₦450,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦120,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦58,900",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦511,100",
                    avatar: null,
                    bold: true,
                  },
                ],
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Prepare",
                  state: "done",
                },
                {
                  label: "Review",
                  state: "on",
                },
                {
                  label: "Approve",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Finance team",
                  total: false,
                },
                {
                  label: "Status",
                  value: "In review",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
            {
              kind: "table",
              head: ["Employee", "Gross", "Allow.", "Deduct.", "Net"],
              rows: [
                [
                  {
                    text: "Ada Okafor",
                    avatar: {
                      initials: "AO",
                      color: "#0B5224",
                    },
                    bold: true,
                  },
                  {
                    text: "₦520,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦160,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦67,600",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦612,400",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Zainab Musa",
                    avatar: {
                      initials: "ZM",
                      color: "#55834C",
                    },
                    bold: true,
                  },
                  {
                    text: "₦610,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦180,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦81,200",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦708,800",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Kofi Mensah",
                    avatar: {
                      initials: "KM",
                      color: "#C88D14",
                    },
                    bold: true,
                  },
                  {
                    text: "₦450,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦120,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦58,900",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦511,100",
                    avatar: null,
                    bold: true,
                  },
                ],
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Prepare",
                  state: "done",
                },
                {
                  label: "Review",
                  state: "done",
                },
                {
                  label: "Approve",
                  state: "on",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "CFO",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Awaiting approval",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
            {
              kind: "table",
              head: ["Employee", "Gross", "Allow.", "Deduct.", "Net"],
              rows: [
                [
                  {
                    text: "Ada Okafor",
                    avatar: {
                      initials: "AO",
                      color: "#0B5224",
                    },
                    bold: true,
                  },
                  {
                    text: "₦520,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦160,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦67,600",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦612,400",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Zainab Musa",
                    avatar: {
                      initials: "ZM",
                      color: "#55834C",
                    },
                    bold: true,
                  },
                  {
                    text: "₦610,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦180,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦81,200",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦708,800",
                    avatar: null,
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Kofi Mensah",
                    avatar: {
                      initials: "KM",
                      color: "#C88D14",
                    },
                    bold: true,
                  },
                  {
                    text: "₦450,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦120,000",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦58,900",
                    avatar: null,
                    bold: false,
                  },
                  {
                    text: "₦511,100",
                    avatar: null,
                    bold: true,
                  },
                ],
              ],
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "COMPENSATION MANAGEMENT",
      titleWidth: 600,
      title: "Managing salaries shouldn't be complicated",
      lead: [
        "Keep employee compensation, bonuses and pay changes organised with a clearer view of what every employee earns.",
      ],
      actions: [
        {
          label: "Explore Compensation Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Salary Structures & Pay Grades",
          text: "Define compensation arrangements for different positions and employee groups.",
        },
        {
          icon: "ib0acdb",
          title: "Allowances & Bonuses",
          text: "Manage recurring allowances, incentives and additional earnings.",
        },
        {
          icon: "i63371a",
          title: "Salary Adjustments",
          text: "Record approved salary increases and compensation changes.",
        },
        {
          icon: "i720570",
          title: "Employee Compensation Records",
          text: "Maintain employee salary details and compensation history.",
        },
        {
          icon: "i471246",
          title: "Compensation Visibility",
          text: "Give authorised HR and finance teams access to relevant pay information.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Compensation Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Breakdown", "History"],
        panes: [
          [
            {
              kind: "profile",
              initials: "AO",
              color: "#0B5224",
              name: "Ada Okafor",
              sub: "Product Designer · Grade P3",
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Base salary",
                  value: "₦520,000",
                  total: false,
                },
                {
                  label: "Housing allowance",
                  value: "₦100,000",
                  total: false,
                },
                {
                  label: "Transport allowance",
                  value: "₦60,000",
                  total: false,
                },
                {
                  label: "Deductions",
                  value: "−₦67,600",
                  total: false,
                },
                {
                  label: "Net pay",
                  value: "₦612,400",
                  total: true,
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
                  title: "Salary adjustment +8%",
                  sub: "Approved · Apr 2026",
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "Promotion to P3",
                  sub: "Approved · Mar 2026",
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Annual bonus",
                  sub: "Paid · Dec 2025",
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
      eyebrow: "EMPLOYEE PAYSLIPS",
      titleWidth: 600,
      title: "Give employees easy access to their pay information",
      lead: [
        "Let employees view their payslips, understand their earnings and access previous salary statements without contacting HR.",
      ],
      actions: [
        {
          label: "Explore Employee Self-Service",
          href: "/hr-self-service",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ibb9987",
          title: "Digital Payslips",
          text: "Generate employee salary statements from payroll records.",
        },
        {
          icon: "ib0acdb",
          title: "Salary Breakdown",
          text: "Show base pay, allowances, deductions and net earnings.",
        },
        {
          icon: "i66f7a7",
          title: "Payslip History",
          text: "Keep previous salary statements available to employees.",
        },
        {
          icon: "iedfb2b",
          title: "Employee Self-Service",
          text: "Allow employees to access permitted payroll information through their workspace.",
        },
        {
          icon: "ia59cf3",
          title: "Downloadable Payslips",
          text: "Provide downloadable copies of available salary statements.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Employee Payslips",
        flat: false,
        badge: "Demo data",
        tabs: ["October", "September", "August"],
        panes: [
          [
            {
              kind: "phone",
              widgets: [
                {
                  kind: "phoneHead",
                  small: "Payslip · October 2026",
                  value: "₦612,400",
                  text: "Net pay",
                },
                {
                  kind: "lines",
                  rows: [
                    {
                      label: "Basic salary",
                      value: "₦520,000",
                      total: false,
                    },
                    {
                      label: "Allowances",
                      value: "₦160,000",
                      total: false,
                    },
                    {
                      label: "Deductions",
                      value: "−₦67,600",
                      total: false,
                    },
                    {
                      label: "Net pay",
                      value: "₦612,400",
                      total: true,
                    },
                  ],
                },
              ],
            },
          ],
          [
            {
              kind: "phone",
              widgets: [
                {
                  kind: "phoneHead",
                  small: "Payslip · September 2026",
                  value: "₦598,900",
                  text: "Net pay",
                },
                {
                  kind: "lines",
                  rows: [
                    {
                      label: "Basic salary",
                      value: "₦520,000",
                      total: false,
                    },
                    {
                      label: "Allowances",
                      value: "₦160,000",
                      total: false,
                    },
                    {
                      label: "Deductions",
                      value: "−₦67,600",
                      total: false,
                    },
                    {
                      label: "Net pay",
                      value: "₦598,900",
                      total: true,
                    },
                  ],
                },
              ],
            },
          ],
          [
            {
              kind: "phone",
              widgets: [
                {
                  kind: "phoneHead",
                  small: "Payslip · August 2026",
                  value: "₦598,900",
                  text: "Net pay",
                },
                {
                  kind: "lines",
                  rows: [
                    {
                      label: "Basic salary",
                      value: "₦520,000",
                      total: false,
                    },
                    {
                      label: "Allowances",
                      value: "₦160,000",
                      total: false,
                    },
                    {
                      label: "Deductions",
                      value: "−₦67,600",
                      total: false,
                    },
                    {
                      label: "Net pay",
                      value: "₦598,900",
                      total: true,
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
      tone: "cream",
      eyebrow: "PAYROLL APPROVALS & CONTROL",
      titleWidth: 600,
      title: "Stay in control of every payroll decision",
      lead: [
        "Give HR and finance teams a structured way to review payroll, manage adjustments and approve salary records before a payroll cycle is finalised.",
      ],
      actions: [
        {
          label: "Explore Payroll Workflows",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i07e3e0",
          title: "Approval Workflows",
          text: "Route payroll submissions to designated reviewers and approvers.",
        },
        {
          icon: "i24bf81",
          title: "Role-Based Access",
          text: "Control who can view, edit and approve sensitive payroll information.",
        },
        {
          icon: "i63371a",
          title: "Payroll Adjustments",
          text: "Review salary changes, deductions and additional earnings before approval.",
        },
        {
          icon: "i2f6721",
          title: "Approval History",
          text: "Maintain records of payroll reviews and decisions.",
        },
        {
          icon: "ic2e545",
          title: "Payroll Exceptions",
          text: "Identify missing information and records requiring attention.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Payroll Approvals & Control",
        flat: false,
        badge: "Demo data",
        tabs: ["Payroll Prepared", "Finance Review", "Final Approval", "Ready for Payment"],
        panes: [
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "on",
                },
                {
                  label: "Finance Review",
                  state: "todo",
                },
                {
                  label: "Final Approval",
                  state: "todo",
                },
                {
                  label: "Ready for Payment",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Amara Nwosu",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Prepared",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "on",
                },
                {
                  label: "Final Approval",
                  state: "todo",
                },
                {
                  label: "Ready for Payment",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Finance team",
                  total: false,
                },
                {
                  label: "Status",
                  value: "In review",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "done",
                },
                {
                  label: "Final Approval",
                  state: "on",
                },
                {
                  label: "Ready for Payment",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "CFO",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Awaiting approval",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Payroll Prepared",
                  state: "done",
                },
                {
                  label: "Finance Review",
                  state: "done",
                },
                {
                  label: "Final Approval",
                  state: "done",
                },
                {
                  label: "Ready for Payment",
                  state: "on",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Assigned reviewer",
                  value: "Payments desk",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Ready",
                  total: false,
                },
                {
                  label: "Employees",
                  value: "248",
                  total: false,
                },
                {
                  label: "Net payroll",
                  value: "₦42.1m",
                  total: true,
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
      eyebrow: "PAYROLL REPORTING & INSIGHTS",
      titleWidth: 600,
      title: "See exactly where your payroll budget goes",
      lead: [
        "Understand employee payroll costs, track compensation changes and access the information your finance team needs.",
      ],
      actions: [
        {
          label: "Explore Payroll Reporting",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i149ad4",
          title: "Payroll Cost Reports",
          text: "Review total earnings, deductions and net payroll.",
        },
        {
          icon: "i24cfea",
          title: "Department Payroll Reports",
          text: "Understand compensation costs across departments and teams.",
        },
        {
          icon: "i5b37d4",
          title: "Compensation Trends",
          text: "Track salary adjustments and changes over time.",
        },
        {
          icon: "ibb9987",
          title: "Payroll History",
          text: "Access previous pay cycles and payroll summaries.",
        },
        {
          icon: "ia59cf3",
          title: "Exportable Reports",
          text: "Prepare payroll data for reporting and reconciliation.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Payroll Reporting & Insights",
        flat: false,
        badge: "Demo data",
        tabs: ["Monthly Trend", "By Department"],
        panes: [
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
          [
            {
              kind: "bars",
              items: [
                {
                  label: "Engineering",
                  value: "38%",
                  percent: 38,
                },
                {
                  label: "Operations",
                  value: "24%",
                  percent: 24,
                },
                {
                  label: "Sales",
                  value: "18%",
                  percent: 18,
                },
                {
                  label: "People",
                  value: "9%",
                  percent: 9,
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
      eyebrow: "CONNECTED HR & WORKFORCE MANAGEMENT",
      titleWidth: 900,
      title: "Your payroll works better when everything is connected",
      leadWidth: 720,
      lead: [
        "Keep employee records, attendance, leave and compensation information connected through the wider Cavaliers OS workforce management platform.",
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
          text: "Keep payroll information aligned with employee profiles and employment changes.",
          href: "/hr-employee",
        },
        {
          icon: "i4e18c9",
          title: "Time, Attendance & Leave",
          text: "Use relevant approved attendance and leave records in payroll workflows.",
          href: "/hr-time",
        },
        {
          icon: "iedfb2b",
          title: "Employee Self-Service",
          text: "Give employees access to payslips and permitted compensation details.",
          href: "/hr-self-service",
        },
        {
          icon: "ibb9987",
          title: "Benefits & Financial Wellness",
          text: "Connect relevant employee benefits and compensation information.",
          href: "/hr",
        },
        {
          icon: "ic8c78e",
          title: "Statutory Compliance & Remittances",
          text: "Support applicable deductions, reporting and remittance processes.",
          href: "/hr-compliance",
        },
        {
          icon: "iecd9a7",
          title: "Global Payroll & International Payments",
          text: "Manage cross-border payroll requirements through a dedicated solution.",
          href: "/hr-compliance",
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
      title: "Payroll questions",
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
            q: "What is payroll management software?",
            a: [
              "Payroll management software helps businesses calculate employee earnings, manage deductions, organise payroll records and coordinate payroll approvals.",
            ],
          },
          {
            q: "Can Cavaliers OS automate payroll calculations?",
            a: [
              "Automated calculations for configured salaries, allowances and deductions are included in the proposed payroll solution.",
            ],
          },
          {
            q: "Can I manage different payroll schedules?",
            a: [
              "The planned platform supports configurable payroll cycles, including monthly and other recurring schedules.",
            ],
          },
          {
            q: "Can I manage employee bonuses and allowances?",
            a: [
              "Allowances, bonuses and salary adjustments are included in the proposed compensation management functionality.",
            ],
          },
          {
            q: "Can employees access their payslips?",
            a: [
              "The planned Employee Self-Service Workspace provides access to permitted payslips and salary information.",
            ],
          },
          {
            q: "Does Cavaliers OS support payroll approvals?",
            a: [
              "The proposed solution includes review and approval workflows for authorised HR and finance administrators.",
            ],
          },
          {
            q: "Can I generate payroll reports?",
            a: [
              "Payroll summaries, departmental cost breakdowns and relevant payroll records are included in the planned reporting features.",
            ],
          },
          {
            q: "Does Cavaliers OS support statutory deductions?",
            a: [
              "The proposed platform is designed to support configurable statutory deductions, subject to jurisdiction-specific requirements and implementation.",
            ],
          },
          {
            q: "Can I pay employees in other countries?",
            a: [
              "Cross-border payments are covered under the separate Global Payroll & International Payments solution, subject to supported countries and payment integrations.",
            ],
          },
          {
            q: "Can payroll connect with attendance and leave management?",
            a: [
              "Relevant approved attendance and leave information is intended to support payroll processing through the wider Cavaliers OS platform.",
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
        "Explore the payroll and compensation workspace.",
        "Discuss your current payroll processes and requirements.",
        "Understand the available configurations and implementation options.",
      ],
      titleWidth: 560,
      title: "See how much easier payroll could be",
      lead: [
        "Discover how Cavaliers OS can help your team manage employee salaries, compensation, calculations and payroll approvals.",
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
                  "Payroll Management",
                  "Compensation Management",
                  "Payroll Reporting",
                  "Global Payroll",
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
      title: "Take the complexity out of managing payroll",
      lead: [
        "Give your HR and finance teams a simpler way to manage employee pay, from preparation to approval.",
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
