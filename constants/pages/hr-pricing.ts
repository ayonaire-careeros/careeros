import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-pricing",
  template: "hr-feature",
  title: "Workforce Management Pricing",
  description:
    "Get the HR, payroll and workforce management tools your business needs. Choose a complete package or request a solution tailored to your organisation.",
  blocks: [
    {
      type: "hero",
      variant: "center",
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
          label: "Workforce Management Pricing",
        },
      ],
      eyebrow: "WORKFORCE MANAGEMENT PRICING",
      title: "Pricing that works for your business",
      lead: "Get the HR, payroll and workforce management tools your business needs. Choose a complete package or request a solution tailored to your organisation.",
      actions: [
        {
          label: "Explore Plans",
          href: "#plans",
          variant: "green",
        },
        {
          label: "Contact Sales",
          href: "/contact",
          variant: "outline",
        },
      ],
    },
    {
      type: "tiers",
      id: "plans",
      tone: "cream",
      eyebrow: "PRICING PACKAGES",
      titleWidth: 900,
      title: "Find the right plan for your team",
      leadWidth: 720,
      lead: [
        "From everyday HR management to more complex workforce operations, choose a package that fits the way your business works.",
      ],
      align: "center",
      tiers: [
        {
          name: "STANDARD",
          badge: "",
          range: "20–100 Employees",
          text: "For businesses organising their everyday HR operations.",
          dark: false,
          label: "Included features",
          action: {
            label: "Get Started",
            href: "#apply",
            variant: "outline",
          },
          features: [
            "HRIS & Employee Management",
            "Employee Directory & Profiles",
            "Employee Records & Documents",
            "Employee Onboarding & Offboarding",
            "Departments & Organisation Management",
            "Time & Attendance Management",
            "Leave & Absence Management",
            "Employee Self-Service",
            "HR & Manager Workspaces",
            "HR Requests & Approval Workflows",
            "Payroll & Compensation Management",
            "Employee Payslips",
            "Basic HR & Payroll Reports",
          ],
        },
        {
          name: "ENTERPRISE",
          badge: "Most complete",
          range: "100+ Employees",
          text: "For organisations with broader workforce needs.",
          dark: true,
          label: "Everything in Standard, plus:",
          action: {
            label: "Request Enterprise Pricing",
            href: "#apply",
            variant: "yellow",
          },
          features: [
            "Multi-Department & Organisational Management",
            "Advanced Roles & Permissions",
            "Advanced HR Workflows & Automation",
            "Custom Approval Workflows",
            "Advanced Payroll & Compensation Configurations",
            "Project & Task Management",
            "Team Collaboration & Workspaces",
            "Time Tracking & Timesheets",
            "Employee Performance Management",
            "Goals, KPIs & OKRs",
            "Performance Reviews & Feedback",
            "Employee Learning & Development",
            "Advanced Workforce Reporting",
            "Enterprise Implementation Support",
            "Dedicated Support Arrangements",
          ],
          more: {
            label: "Explore Enterprise features",
            groups: [
              {
                tab: "Workforce Management",
                items: [
                  "Multi-Department & Organisational Management",
                  "Advanced Roles & Permissions",
                  "Advanced HR Workflows & Automation",
                  "Custom Approval Workflows",
                  "Advanced Payroll & Compensation Configurations",
                ],
              },
              {
                tab: "Project Management",
                items: [
                  "Project & Task Management",
                  "Team Collaboration & Workspaces",
                  "Time Tracking & Timesheets",
                ],
              },
              {
                tab: "Performance",
                items: [
                  "Employee Performance Management",
                  "Goals, KPIs & OKRs",
                  "Performance Reviews & Feedback",
                  "Employee Learning & Development",
                ],
              },
              {
                tab: "Administration & Support",
                items: [
                  "Advanced Workforce Reporting",
                  "Enterprise Implementation Support",
                  "Dedicated Support Arrangements",
                ],
              },
            ],
          },
        },
        {
          name: "CUSTOM",
          badge: "",
          range: "Built Around Your Needs",
          text: "For businesses with unique workforce requirements. Choose the products and services your organisation requires.",
          dark: false,
          label: "Build your package",
          packages: [
            "HRIS & Employee Management",
            "Time, Attendance & Leave Management",
            "Payroll & Compensation Management",
            "Project & Task Management",
            "Employee Performance & Goals",
            "Employee Self-Service & HR Workspaces",
            "Global Payroll & International Payments",
            "Statutory Compliance & Remittances",
            "Employer of Record (EOR)",
            "Managed Workforce & Outsourcing",
            "Custom HR & Approval Workflows",
            "Custom Integrations & API Requirements",
            "Data Migration & Implementation Support",
            "Tailored Support Arrangements",
          ],
          builder: {
            selectLabel: "Number of employees",
            options: ["1–20", "20–100", "100+"],
            placeholder: "Country of operation",
            selected: "2",
            suffix: "solutions selected",
            note: "This is a sample configuration tool. Pricing is set through a commercial proposal, not calculated here.",
            action: {
              label: "Request Custom Pricing",
              href: "#apply",
              variant: "green",
            },
          },
        },
      ],
      note: "Package contents, fees, employee limits, supported countries and implementation arrangements are subject to confirmation. These packages are proposed for the Cavaliers OS commercial offering.",
    },
    {
      type: "cards",
      footer: {
        action: { label: "Build Your Package", href: "#custom", variant: "outline" },
      },
      tone: "white",
      columns: 4,
      layout: "grid",
      cards: [
        {
          icon: "ibb9987",
          title: "Individual solutions",
          tint: true,
          text: "Select specific HR, payroll or workforce products.",
        },
        {
          icon: "i893406",
          title: "Complete WORK suite",
          tint: true,
          text: "Bring employee management, payroll, projects and performance together.",
        },
        {
          icon: "i61f0c3",
          title: "Enterprise requirements",
          tint: true,
          text: "Discuss advanced permissions, workflows, reporting and integrations.",
        },
        {
          icon: "i0177c0",
          title: "Global workforce services",
          tint: true,
          text: "Explore international payroll, EOR and compliance services where supported.",
        },
      ],
      eyebrow: "CHOOSE WHAT WORKS FOR YOUR BUSINESS",
      titleWidth: 720,
      title: "Need something more specific?",
      lead: [
        "Whether you need payroll alone, a complete HR suite or workforce management across multiple countries, we'll help you explore a suitable arrangement.",
      ],
      id: "custom-sol",
    },
    {
      type: "split",
      tone: "cream",
      titleWidth: 1240,
      title: "Questions about Cavaliers OS pricing",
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
            q: "How much does Cavaliers OS cost?",
            a: [
              "Pricing depends on the selected package, number of employees, required solutions and implementation arrangements.",
            ],
          },
          {
            q: "What's included in the Standard Plan?",
            a: [
              "The proposed Standard Plan covers core HR management, employee self-service, attendance, leave, payroll and HR reporting.",
            ],
          },
          {
            q: "What's included in the Enterprise Plan?",
            a: [
              "Enterprise builds on Standard with expanded workforce, project management, performance management, permissions and support capabilities.",
            ],
          },
          {
            q: "Can I choose individual products?",
            a: [
              "The proposed Custom Package lets organisations request specific products without selecting the entire suite.",
            ],
          },
          {
            q: "Can I upgrade from Standard to Enterprise?",
            a: [
              "The proposed pricing model is designed to accommodate business growth and changing workforce requirements.",
            ],
          },
          {
            q: "Does Custom include global payroll?",
            a: [
              "Global payroll can be requested as part of a custom package, subject to supported jurisdictions, payment providers and implementation.",
            ],
          },
          {
            q: "Are implementation and setup fees included?",
            a: [
              "Any applicable setup, migration and implementation charges will be provided in the final pricing proposal.",
            ],
          },
          {
            q: "Is a free trial available?",
            a: [
              "Trial arrangements have not yet been confirmed. Businesses can request a product demonstration.",
            ],
          },
          {
            q: "Do you offer annual billing?",
            a: [
              "Billing periods will be confirmed in your pricing proposal, including any options for annual agreements.",
            ],
          },
          {
            q: "What if we have fewer than 20 employees?",
            a: [
              "Talk to our team. We'll recommend the most suitable package or a custom arrangement for smaller teams.",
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
        "Get a proposal matched to your team size.",
        "Choose a complete suite or only the products you need.",
        "Understand setup, migration and support options.",
      ],
      titleWidth: 560,
      title: "Let's find the right plan for your business",
      lead: [
        "Tell us about your organisation and the solutions you need. We'll help you explore a suitable package.",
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
                label: "Preferred plan",
                kind: "select",
                required: true,
                options: ["Standard", "Enterprise", "Custom"],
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
          submit: "Get My Pricing Proposal",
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
      title: "Your business deserves tools that work together",
      lead: [
        "Find the right combination of HR, payroll and workforce management solutions for your organisation.",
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
