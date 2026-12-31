import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-work",
  template: "ai-agent",
  title: "AI Work",
  description: "AI work: paid AI tasks and projects for professionals.",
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
          label: "Job Board",
          href: "/jobs",
        },
        {
          label: "AI Work",
        },
      ],
      title: "Get paid to make **AI better**",
      lead: "Flexible, remote AI work for professionals: evaluate model outputs, write expert examples, label data and test AI products in your field.",
      actions: [
        {
          label: "Apply for AI Work",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Browse Jobs",
          href: "/jobs",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/ai.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Task available",
          value: "Evaluate finance answers",
          sub: "$28/hr",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Weekly hours",
          value: "You choose",
          progress: 60,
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
          icon: "idfb441",
          title: "Model evaluation",
          text: "Rate and compare AI answers for accuracy and quality.",
        },
        {
          icon: "i016f3d",
          title: "Expert writing",
          text: "Write example answers in your area of expertise.",
        },
        {
          icon: "ib0acdb",
          title: "Data labelling",
          text: "Annotate text, images and audio.",
        },
        {
          icon: "i7b79ad",
          title: "Red-teaming",
          text: "Find where AI systems fail, safely.",
        },
        {
          icon: "i5acc57",
          title: "Coding tasks",
          text: "Review and write code for AI training.",
        },
        {
          icon: "i506ad5",
          title: "Language & localisation",
          text: "Work in African and global languages.",
        },
      ],
      titleWidth: 720,
      title: "Types of AI work",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Apply",
          text: "Tell us your expertise and languages.",
        },
        {
          num: "02",
          title: "Qualify",
          text: "Short assessment for your domain.",
        },
        {
          num: "03",
          title: "Work",
          text: "Pick tasks that fit your schedule.",
        },
        {
          num: "04",
          title: "Get paid",
          text: "Weekly payouts for approved work.",
        },
      ],
      titleWidth: 720,
      title: "How it works",
    },
    {
      type: "split",
      tone: "cream",
      title: "Apply for AI work",
      lead: ["We’ll match you with projects in your field."],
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
                name: "pemail",
                label: "Email address",
                kind: "email",
                placeholder: "you@email.com",
                required: true,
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
                name: "level",
                label: "Experience level",
                kind: "select",
                required: true,
                options: [
                  "Student / Graduate",
                  "Entry level (0–2 yrs)",
                  "Mid level (3–5 yrs)",
                  "Senior (6–10 yrs)",
                  "Lead / Executive (10+ yrs)",
                ],
              },
            ],
            [
              {
                name: "title",
                label: "Current or target role",
                kind: "text",
                placeholder: "e.g. Data Analyst",
                required: true,
              },
              {
                name: "link",
                label: "Portfolio, LinkedIn or GitHub",
                kind: "url",
                optional: true,
                placeholder: "https://",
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
          submit: "Apply Now",
          success: {
            title: "Thank you, we’ve got it",
            text: "We’ll email you an assessment within a few days.",
          },
        },
      },
      id: "apply",
    },
  ],
};
