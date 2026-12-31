import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "bpo",
  template: "employer-solution",
  title: "Business Process Outsourcing",
  description: "Business Process Outsourcing.",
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
          label: "Employer of Record & Outsourcing",
          href: "/eor",
        },
        {
          label: "Business Process Outsourcing",
        },
      ],
      title: "Hand off routine processes to **a managed team**",
      lead: "Customer support, finance operations, data processing and back-office work, delivered by trained teams with clear service levels and reporting.",
      actions: [
        {
          label: "Request a Proposal",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Workforce Outsourcing",
          href: "/outsourcing",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/in1.jpg",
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
          icon: "ic6f087",
          title: "Customer support",
          text: "Chat, email and phone support across time zones.",
        },
        {
          icon: "i91feca",
          title: "Finance & accounting ops",
          text: "Invoicing, reconciliation and collections.",
        },
        {
          icon: "i149ad4",
          title: "Data processing",
          text: "Entry, cleansing, labelling and enrichment.",
        },
        {
          icon: "i7ad64d",
          title: "HR administration",
          text: "Onboarding paperwork, records and payroll inputs.",
        },
        {
          icon: "i24cfea",
          title: "Content moderation",
          text: "Trust and safety reviews at scale.",
        },
        {
          icon: "i19e80c",
          title: "Sales support",
          text: "Lead research, CRM hygiene and appointment setting.",
        },
      ],
      titleWidth: 720,
      title: "Processes we run",
    },
    {
      type: "split",
      tone: "green",
      title: "Why outsource with us",
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Clear SLAs",
            text: "Agreed targets with monthly reporting.",
          },
          {
            num: "02",
            title: "Trained teams",
            text: "Recruited and trained for your process.",
          },
          {
            num: "03",
            title: "Secure by default",
            text: "Access controls, NDAs and audit trails.",
          },
          {
            num: "04",
            title: "Flexible scale",
            text: "Grow or shrink capacity as demand changes.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      title: "Request a BPO proposal",
      lead: ["We’ll map your process and propose a team and service levels."],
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
