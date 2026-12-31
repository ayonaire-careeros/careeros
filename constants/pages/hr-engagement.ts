import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hr-engagement",
  template: "hr-feature",
  title: "Employee Engagement & Collaboration",
  description: "Employee Engagement & Collaboration on the Cavaliers OS HR & Workforce Platform.",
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
          label: "Employee Engagement & Collaboration",
        },
      ],
      title: "Employee engagement **&** collaboration",
      lead: "Strengthen communication, recognition and feedback across your workplace.",
      actions: [
        {
          label: "Book a Demo",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Start Free Trial",
          href: "/get-started",
          variant: "outline",
        },
      ],
      chips: ["Works on its own", "Connects to the full platform", "14-day free trial"],
      image: "/assets/images/photos/case.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
        },
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "id89e2e",
          title: "Engagement management",
          text: "Measure and improve engagement.",
        },
        {
          icon: "ie41bf0",
          title: "Surveys & feedback",
          text: "Pulse and annual surveys.",
        },
        {
          icon: "i79c6c0",
          title: "Internal communication & announcements",
          text: "Company-wide news and updates.",
        },
        {
          icon: "i9dbad7",
          title: "Employee chat & team communication",
          text: "Team channels and direct messages.",
        },
        {
          icon: "i4e18c9",
          title: "Meeting & company calendar",
          text: "Meetings and company events.",
        },
        {
          icon: "i016f3d",
          title: "Recognition & rewards",
          text: "Celebrate great work.",
        },
        {
          icon: "ic8c78e",
          title: "Grievance & disciplinary management",
          text: "Fair, documented processes.",
        },
      ],
      titleWidth: 720,
      title: "Everything in employee engagement & collaboration",
      lead: ["Use it on its own or connect it to the rest of the platform."],
    },
    {
      type: "split",
      tone: "green",
      title: "Connected workflows, less admin",
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Shared employee data",
            text: "One record used across products, with permissions.",
          },
          {
            num: "02",
            title: "Role-based workspaces",
            text: "Employers, HR, managers, employees, recruiters and finance each see what they need.",
          },
          {
            num: "03",
            title: "Automation between products",
            text: "Approved leave updates availability, new hires flow into payroll, reviews inform development plans.",
          },
          {
            num: "04",
            title: "Secure and auditable",
            text: "Access controls, audit logs and privacy by design.",
          },
        ],
      },
    },
    {
      type: "cards",
      footer: { note: "Prices per employee per month. Minimum 5 employees.", center: true },
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Starter",
          plan: true,
          text: "For small teams getting organised.",
          list: ["Up to 25 employees", "Core features", "Email support"],
          price: {
            amount: "$3",
            note: "/month",
            yearly: "$2.40",
          },
          action: {
            label: "Start Free Trial",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          title: "Business",
          plan: true,
          text: "For growing organisations.",
          list: [
            "Unlimited employees",
            "All features on this page",
            "Automations & integrations",
            "Priority support",
          ],
          price: {
            amount: "$5",
            note: "/month",
            yearly: "$4",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Start Free Trial",
            href: "/get-started",
            variant: "yellow",
          },
        },
        {
          title: "Enterprise",
          plan: true,
          text: "For complex and multi-country teams.",
          list: [
            "Everything in Business",
            "SSO & advanced security",
            "Dedicated success manager",
            "Custom SLAs",
          ],
          price: {
            amount: "Custom",
            note: "",
          },
          action: {
            label: "Talk to Sales",
            href: "/contact",
            variant: "outline",
          },
        },
      ],
      titleWidth: 860,
      title: "Pricing",
      lead: ["Per employee, per month. Buy only this product, or bundle the platform."],
      align: "center",
      billing: true,
      id: "pricing",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          title: "HRIS & employee management",
          text: "Centralise employee information, organise records and automate routine HR administration.",
          link: {
            label: "Explore",
            href: "/hr-employee",
          },
        },
        {
          icon: "ibb9987",
          title: "Payroll & compensation",
          text: "Run accurate payroll, manage salary structures and benefits, and support employee financial wellness.",
          link: {
            label: "Explore",
            href: "/hr-payroll",
          },
        },
        {
          icon: "i66f7a7",
          title: "Time, attendance & leave",
          text: "Track attendance, manage leave, plan shifts and understand productivity, for office, remote and hybrid teams.",
          link: {
            label: "Explore",
            href: "/hr-time",
          },
        },
      ],
      titleWidth: 720,
      title: "Other HR products",
    },
    {
      type: "split",
      tone: "cream",
      title: "Book a employee engagement & collaboration demo",
      lead: ["See it with your own workflows. 30 minutes, no pressure."],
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
                name: "size",
                label: "Team size",
                kind: "select",
                required: true,
                options: ["1–10", "11–50", "51–200", "201–1,000", "1,000+"],
              },
            ],
            [
              {
                name: "phone",
                label: "Phone / WhatsApp",
                kind: "tel",
                optional: true,
                placeholder: "+234 800 000 0000",
              },
            ],
            [
              {
                name: "msg",
                label: "How can we help?",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us a little about what you need…",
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
          submit: "Book My Demo",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "apply",
    },
  ],
};
