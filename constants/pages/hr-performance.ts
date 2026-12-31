import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-performance",
  template: "hr-feature",
  title: "Performance & Goals Management",
  description:
    "Align employee goals with business priorities, track performance, manage reviews and support continuous development with one connected platform.",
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
          label: "Performance & Goals Management",
        },
      ],
      eyebrow: "EMPLOYEE PERFORMANCE & GOALS MANAGEMENT SOFTWARE",
      title: "Build a high-performing team, one goal at a time",
      lead: "Align employee goals with business priorities, track performance, manage reviews and support continuous development with one connected platform.",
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
        title: "Cavaliers OS / Performance & Goals Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Overview", "Goals & OKRs", "Reviews", "Development"],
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
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i7595b6",
          title: "Clearer goals",
          tint: true,
          text: "Help employees understand priorities and expectations.",
        },
        {
          icon: "i149ad4",
          title: "Better performance visibility",
          tint: true,
          text: "Keep progress, achievements and challenges in view.",
        },
        {
          icon: "i893406",
          title: "Meaningful employee development",
          tint: true,
          text: "Turn feedback into practical opportunities for growth.",
        },
      ],
      eyebrow: "THE VALUE",
      titleWidth: 900,
      title: "Great performance starts with clear expectations",
      leadWidth: 720,
      lead: [
        "Give employees a clearer understanding of what success looks like while helping managers track progress, recognise contributions and support improvement.",
      ],
      align: "center",
      id: "features",
    },
    {
      type: "spotlight",
      tone: "white",
      eyebrow: "GOALS, KPIs & OKR MANAGEMENT",
      titleWidth: 600,
      title: "Turn business priorities into goals everyone can work towards",
      lead: [
        "Connect company objectives with team and individual goals so employees understand how their work contributes to business success.",
      ],
      actions: [
        {
          label: "Explore Goals & OKRs",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Company & Department Goals",
          text: "Define organisational priorities and team objectives.",
        },
        {
          icon: "i2f6721",
          title: "Individual Employee Goals",
          text: "Set clear expectations and measurable outcomes.",
        },
        {
          icon: "i2f6721",
          title: "Objectives & Key Results (OKRs)",
          text: "Organise objectives around measurable key results.",
        },
        {
          icon: "i2f6721",
          title: "Key Performance Indicators (KPIs)",
          text: "Track performance against defined metrics and targets.",
        },
        {
          icon: "i2f6721",
          title: "Goal Progress Tracking",
          text: "Monitor milestones, completion and performance updates.",
        },
        {
          icon: "i2f6721",
          title: "Goal Alignment",
          text: "Connect individual contributions to wider business priorities.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Goals, Kpis & Okr Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Company Objective", "Department Goal", "Employee Goal"],
        panes: [
          [
            {
              kind: "okr",
              title: "Grow revenue 30% in FY26",
              sub: "Company objective · Leadership",
              percent: 62,
              active: true,
              indent: 0,
            },
            {
              kind: "okr",
              title: "Launch 2 new payroll markets",
              sub: "Department goal · Product",
              percent: 48,
              active: false,
              indent: 22,
            },
            {
              kind: "okr",
              title: "Ship Kenya payroll rules",
              sub: "Employee goal · Zainab Musa",
              percent: 75,
              active: false,
              indent: 44,
            },
          ],
          [
            {
              kind: "okr",
              title: "Grow revenue 30% in FY26",
              sub: "Company objective · Leadership",
              percent: 62,
              active: false,
              indent: 0,
            },
            {
              kind: "okr",
              title: "Launch 2 new payroll markets",
              sub: "Department goal · Product",
              percent: 48,
              active: true,
              indent: 22,
            },
            {
              kind: "okr",
              title: "Ship Kenya payroll rules",
              sub: "Employee goal · Zainab Musa",
              percent: 75,
              active: false,
              indent: 44,
            },
          ],
          [
            {
              kind: "okr",
              title: "Grow revenue 30% in FY26",
              sub: "Company objective · Leadership",
              percent: 62,
              active: false,
              indent: 0,
            },
            {
              kind: "okr",
              title: "Launch 2 new payroll markets",
              sub: "Department goal · Product",
              percent: 48,
              active: false,
              indent: 22,
            },
            {
              kind: "okr",
              title: "Ship Kenya payroll rules",
              sub: "Employee goal · Zainab Musa",
              percent: 75,
              active: true,
              indent: 44,
            },
          ],
        ],
      },
    },
    {
      type: "spotlight",
      tone: "cream",
      eyebrow: "EMPLOYEE PERFORMANCE MANAGEMENT",
      titleWidth: 600,
      title: "Know what's working, where support is needed and who's making progress",
      lead: [
        "Bring employee goals, performance records and manager observations into one place for more informed performance discussions.",
      ],
      actions: [
        {
          label: "Explore Performance Management",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i720570",
          title: "Employee Performance Records",
          text: "Keep performance information organised over time.",
        },
        {
          icon: "i44f264",
          title: "Progress & Achievement Tracking",
          text: "Monitor outcomes against assigned goals.",
        },
        {
          icon: "i7595b6",
          title: "Performance Check-Ins",
          text: "Support regular conversations about progress and challenges.",
        },
        {
          icon: "i893406",
          title: "Manager Observations",
          text: "Document relevant achievements, concerns and contributions.",
        },
        {
          icon: "i66f7a7",
          title: "Performance History",
          text: "Maintain records of previous reviews and assessments.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Employee Performance Management",
        flat: false,
        badge: "Demo data",
        tabs: ["Goals", "Performance", "Feedback"],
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
              kind: "kpis",
              items: [
                {
                  label: "Goals on track",
                  value: "4 / 5",
                  delta: "",
                },
                {
                  label: "Last rating",
                  value: "4.2",
                  delta: "",
                },
                {
                  label: "Check-ins",
                  value: "6",
                  delta: "",
                },
              ],
            },
            {
              kind: "chart",
              cols: [
                {
                  label: "Q4",
                  height: 86,
                },
                {
                  label: "Q1",
                  height: 90,
                },
                {
                  label: "Q2",
                  height: 95,
                },
                {
                  label: "Q3",
                  height: 100,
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
                  title: "Great facilitation in the payroll workshop",
                  sub: "Recognition · Tunde Bello · 2d ago",
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "1:1 check-in scheduled",
                  sub: "Thu 10:00 · with Tunde",
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Hit Q3 design-system goal",
                  sub: "Achievement · 1w ago",
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "Try sharing drafts earlier",
                  sub: "Feedback · 2w ago",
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
      eyebrow: "PERFORMANCE REVIEWS & APPRAISALS",
      titleWidth: 600,
      title: "Make performance reviews worth more than a rating",
      lead: [
        "Give managers and employees a structured way to reflect on achievements, discuss challenges and agree on what comes next.",
      ],
      actions: [
        {
          label: "Explore Performance Reviews",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i471246",
          title: "Performance Review Cycles",
          text: "Organise scheduled assessments and appraisals.",
        },
        {
          icon: "idfb441",
          title: "Self-Assessments",
          text: "Let employees reflect on their contributions and progress.",
        },
        {
          icon: "i893406",
          title: "Manager Evaluations",
          text: "Review employee performance against defined expectations.",
        },
        {
          icon: "i7595b6",
          title: "Performance Ratings",
          text: "Apply consistent assessment criteria where appropriate.",
        },
        {
          icon: "ie41bf0",
          title: "Review Feedback & Documentation",
          text: "Keep review comments, assessments and outcomes together.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Performance Reviews & Appraisals",
        flat: false,
        badge: "Demo data",
        tabs: ["Self-Assessment", "Manager Review", "Final Review"],
        panes: [
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Self-Assessment",
                  state: "on",
                },
                {
                  label: "Manager Review",
                  state: "todo",
                },
                {
                  label: "Final Review",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Reviewer",
                  value: "Ada Okafor",
                  total: false,
                },
                {
                  label: "Rating",
                  value: "Self: 4 / 5",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Submitted",
                  total: false,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Self-Assessment",
                  state: "done",
                },
                {
                  label: "Manager Review",
                  state: "on",
                },
                {
                  label: "Final Review",
                  state: "todo",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Reviewer",
                  value: "Tunde Bello",
                  total: false,
                },
                {
                  label: "Rating",
                  value: "Manager: 4 / 5",
                  total: false,
                },
                {
                  label: "Status",
                  value: "In review",
                  total: false,
                },
              ],
            },
          ],
          [
            {
              kind: "stages",
              steps: [
                {
                  label: "Self-Assessment",
                  state: "done",
                },
                {
                  label: "Manager Review",
                  state: "done",
                },
                {
                  label: "Final Review",
                  state: "on",
                },
              ],
            },
            {
              kind: "lines",
              rows: [
                {
                  label: "Reviewer",
                  value: "HR panel",
                  total: false,
                },
                {
                  label: "Rating",
                  value: "Final: 4 / 5",
                  total: false,
                },
                {
                  label: "Status",
                  value: "Scheduled",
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
      eyebrow: "CONTINUOUS FEEDBACK & RECOGNITION",
      titleWidth: 600,
      title: "Don't wait until the next review to have a meaningful conversation",
      lead: [
        "Help managers give timely feedback, recognise good work and address performance challenges before they become bigger problems.",
      ],
      actions: [
        {
          label: "Explore Feedback",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "ie41bf0",
          title: "Continuous Feedback",
          text: "Share observations and suggestions throughout the review cycle.",
        },
        {
          icon: "i016f3d",
          title: "Employee Recognition",
          text: "Acknowledge achievements and valuable contributions.",
        },
        {
          icon: "i7595b6",
          title: "One-on-One Check-Ins",
          text: "Keep performance discussions and follow-up actions organised.",
        },
        {
          icon: "i66f7a7",
          title: "Feedback History",
          text: "Maintain a record of conversations and progress.",
        },
      ],
      columns: 2,
      flip: true,
      app: {
        title: "Cavaliers OS / Continuous Feedback & Recognition",
        flat: false,
        badge: "Demo data",
        tabs: [],
        panes: [
          [
            {
              kind: "feed",
              items: [
                {
                  initials: "AO",
                  color: "#0B5224",
                  title: "Great facilitation in the payroll workshop",
                  sub: "Recognition · Tunde Bello · 2d ago",
                },
                {
                  initials: "TB",
                  color: "#55834C",
                  title: "1:1 check-in scheduled",
                  sub: "Thu 10:00 · with Tunde",
                },
                {
                  initials: "ZM",
                  color: "#C88D14",
                  title: "Hit Q3 design-system goal",
                  sub: "Achievement · 1w ago",
                },
                {
                  initials: "DE",
                  color: "#2F5F2C",
                  title: "Try sharing drafts earlier",
                  sub: "Feedback · 2w ago",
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
      eyebrow: "EMPLOYEE DEVELOPMENT & GROWTH",
      titleWidth: 600,
      title: "Performance management should help people grow",
      lead: [
        "Move beyond assessments with development plans that help employees strengthen their skills, improve performance and prepare for new opportunities.",
      ],
      actions: [
        {
          label: "Explore Employee Development",
          href: "#apply",
          variant: "green",
        },
      ],
      features: [
        {
          icon: "i2f6721",
          title: "Individual Development Plans",
          text: "Identify growth priorities and development objectives.",
        },
        {
          icon: "i2f6721",
          title: "Skills & Competency Development",
          text: "Highlight capabilities employees need to strengthen.",
        },
        {
          icon: "i2f6721",
          title: "Training & Learning Recommendations",
          text: "Connect development needs with relevant learning activities.",
        },
        {
          icon: "i2f6721",
          title: "Career Growth Planning",
          text: "Support career conversations and future role readiness.",
        },
        {
          icon: "i2f6721",
          title: "Development Progress",
          text: "Track agreed actions and learning milestones.",
        },
      ],
      columns: 2,
      flip: false,
      app: {
        title: "Cavaliers OS / Employee Development & Growth",
        flat: false,
        badge: "Demo data",
        tabs: ["Development Goals", "Learning Activities", "Progress"],
        panes: [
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
          [
            {
              kind: "checklist",
              items: [
                {
                  text: "Stakeholder management course",
                  done: true,
                },
                {
                  text: "Mentoring with design lead",
                  done: false,
                },
                {
                  text: "Present at design review",
                  done: false,
                },
                {
                  text: "Accessibility certification",
                  done: false,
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
      type: "ecosystem",
      tone: "cream",
      eyebrow: "CONNECTED PEOPLE & PERFORMANCE",
      titleWidth: 900,
      title: "See the bigger picture behind employee performance",
      leadWidth: 720,
      lead: [
        "Bring performance information closer to the work employees do and the development opportunities available to them through Cavaliers OS.",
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
          text: "Connect performance records with employee profiles and employment information.",
          href: "/hr-employee",
        },
        {
          icon: "i7ad64d",
          title: "Project & Task Management",
          text: "Reference relevant assignments, deliverables and work outcomes.",
          href: "/hr-projects",
        },
        {
          icon: "i7595b6",
          title: "Learning & Development",
          text: "Connect performance gaps with training and development plans.",
          href: "/training",
        },
        {
          icon: "i2554ca",
          title: "Employee & Manager Workspaces",
          text: "Give employees and managers access to relevant goals, reviews and feedback.",
          href: "/hr-self-service",
        },
        {
          icon: "i149ad4",
          title: "Workforce Analytics",
          text: "Explore performance trends, goal progress and workforce insights.",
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
      type: "split",
      tone: "white",
      titleWidth: 1240,
      title: "Questions about employee performance management",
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
            q: "What is employee performance management software?",
            a: [
              "Employee performance management software helps organisations set goals, assess performance, manage reviews and support employee development.",
            ],
          },
          {
            q: "Can Cavaliers OS manage employee KPIs and OKRs?",
            a: [
              "The planned solution includes goal setting, KPIs, OKRs and progress tracking across organisational, team and employee levels.",
            ],
          },
          {
            q: "Can managers conduct performance reviews?",
            a: [
              "The proposed platform supports structured performance assessments, manager evaluations and review documentation.",
            ],
          },
          {
            q: "Can employees complete self-assessments?",
            a: ["Self-assessments are included in the planned performance review experience."],
          },
          {
            q: "Can we manage different performance review cycles?",
            a: [
              "The proposed solution is designed to support configurable review schedules and assessment periods.",
            ],
          },
          {
            q: "Does Cavaliers OS support continuous employee feedback?",
            a: [
              "Continuous feedback, check-ins and recognition are part of the planned performance management capabilities.",
            ],
          },
          {
            q: "Can employees access their own goals and reviews?",
            a: [
              "The proposed Employee Self-Service Workspace provides access to permitted performance information.",
            ],
          },
          {
            q: "Can performance management connect with employee learning?",
            a: [
              "The platform is designed to connect performance and development information with relevant learning activities.",
            ],
          },
          {
            q: "Can employee goals connect with project deliverables?",
            a: [
              "Relevant project outcomes may support performance discussions through the wider WORK ecosystem. The exact connections depend on implementation.",
            ],
          },
          {
            q: "Can we customise review forms and rating scales?",
            a: [
              "Configurable review templates and rating criteria are part of the proposed review setup.",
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
        "Explore the performance management workspace.",
        "Discuss your goals and employee review processes.",
        "Understand the proposed configuration and implementation options.",
      ],
      titleWidth: 560,
      title: "See how Cavaliers OS can help your people perform better",
      lead: [
        "Discover a more connected way to align goals, manage performance and support employee development.",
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
                  "Performance Management",
                  "Goals & OKRs",
                  "Performance Reviews",
                  "Employee Development",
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
      title: "Better performance begins with better conversations",
      lead: [
        "Give your people clearer goals, meaningful feedback and the support they need to do their best work.",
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
