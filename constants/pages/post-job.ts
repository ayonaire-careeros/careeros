import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "post-job",
  template: "employer-solution",
  title: "Post a Job",
  description: "Post a job or project on Cavaliers OS.",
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
          label: "Post a Job",
        },
      ],
      title: "Post a job and **meet qualified people**",
      lead: "Tell us about the role or project. We’ll publish it, promote it to matched professionals and help you review applicants.",
      actions: [
        {
          label: "Start Posting",
          href: "#apply",
          variant: "green",
        },
        {
          label: "See Plans",
          href: "/attract-jobs",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/need.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          rows: [
            {
              title: "Role details",
              sub: "",
              score: "Done",
            },
            {
              title: "AI description",
              sub: "",
              score: "Done",
            },
            {
              title: "Promotion settings",
              sub: "",
              score: "Next",
            },
            {
              title: "Publish",
              sub: "",
              score: "Next",
            },
          ],
        },
      ],
    },
    {
      type: "split",
      tone: "white",
      title: "Tell us about the role",
      lead: ["It takes about three minutes. You can edit everything before it goes live."],
      side: {
        kind: "form",
        form: {
          segments: ["Full-time role", "Freelance project", "Internship"],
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
                name: "role",
                label: "Role you’re hiring for",
                kind: "text",
                placeholder: "e.g. Senior ML Engineer",
                required: true,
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
              {
                name: "budget",
                label: "Budget range",
                kind: "select",
                required: true,
                options: [
                  "Under $2,000",
                  "$2,000–$10,000",
                  "$10,000–$50,000",
                  "$50,000+",
                  "Not sure yet",
                ],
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
          submit: "Post My Job",
          success: {
            title: "Your job is in review",
            text: "We’ll check it and publish it within 24 hours. You’ll get an email when it’s live.",
          },
        },
      },
      id: "apply",
    },
  ],
};
