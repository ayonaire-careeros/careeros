import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "embedded-teams",
  template: "employer-solution",
  title: "Managed Embedded Teams",
  description: "Managed embedded teams.",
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
          label: "Freelancing Platform",
          href: "/marketplace",
        },
        {
          label: "Managed Embedded Teams",
        },
      ],
      title: "A full team, **embedded in yours**",
      lead: "We assemble engineers, designers, analysts and a delivery lead who work inside your tools and rituals, while we handle hiring, HR and performance.",
      actions: [
        {
          label: "Build My Team",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Talk to Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/dev.jpg",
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
          icon: "i66f7a7",
          title: "Ready in weeks",
          text: "Skip months of hiring. Your team starts in 2–4 weeks.",
        },
        {
          icon: "id89e2e",
          title: "Your culture, your tools",
          text: "They join your standups, Slack and repos.",
        },
        {
          icon: "ibb9987",
          title: "Managed for you",
          text: "We handle HR, payroll, equipment and performance.",
        },
        {
          icon: "i7ad64d",
          title: "Flexible size",
          text: "Add or remove people as your roadmap changes.",
        },
        {
          icon: "ic2e545",
          title: "Delivery lead included",
          text: "One point of contact accountable for delivery.",
        },
        {
          icon: "i44f264",
          title: "Cost-effective",
          text: "Senior talent at a sustainable cost.",
        },
      ],
      titleWidth: 720,
      title: "Why embedded teams work",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Scope",
          text: "Goals, skills and team shape.",
        },
        {
          num: "02",
          title: "Assemble",
          text: "We hire and vet each member.",
        },
        {
          num: "03",
          title: "Embed",
          text: "Onboarding into your workflows.",
        },
        {
          num: "04",
          title: "Deliver",
          text: "Regular reporting and reviews.",
        },
      ],
      titleWidth: 720,
      title: "From brief to team",
    },
    {
      type: "split",
      tone: "cream",
      title: "Build your embedded team",
      lead: ["Tell us what you’re building."],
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
                name: "when",
                label: "When do you need to start?",
                kind: "select",
                required: true,
                options: ["Immediately", "Within 30 days", "In 1–3 months", "Just exploring"],
              },
            ],
            [
              {
                name: "msg",
                label: "How can we help?",
                kind: "textarea",
                placeholder: "Tell us a little about what you need…",
                required: true,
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
          submit: "Submit",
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
