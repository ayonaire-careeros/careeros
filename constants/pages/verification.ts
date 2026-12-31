import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "verification",
  template: "company",
  title: "Get Verified as an Expert",
  description: "Get verified as an expert on Cavaliers OS.",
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
          label: "Get Verified as an Expert",
        },
      ],
      title: "Get verified so **employers pick you first**",
      lead: "Verified experts appear higher in search, earn client trust faster and get invited to premium projects.",
      actions: [
        {
          label: "Start Verification",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Join as Talent",
          href: "/join-as-talent",
          variant: "outline",
        },
      ],
      image: "/assets/images/people/p3.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          rows: [
            {
              title: "Identity confirmed",
              sub: "",
              score: "Done",
            },
            {
              title: "Work history reviewed",
              sub: "",
              score: "Done",
            },
            {
              title: "Skills assessment",
              sub: "",
              score: "Next",
            },
            {
              title: "Expert interview",
              sub: "",
              score: "Next",
            },
          ],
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
          icon: "i7b79ad",
          title: "Verified badge",
          text: "A clear signal of trust on your profile.",
        },
        {
          icon: "i7595b6",
          title: "Higher ranking",
          text: "Show up first in client searches.",
        },
        {
          icon: "ia1aaca",
          title: "Premium invitations",
          text: "Access to managed and enterprise projects.",
        },
      ],
      titleWidth: 720,
      title: "What changes once you’re verified",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Identity check",
          text: "Confirm who you are.",
        },
        {
          num: "02",
          title: "Work history",
          text: "Share references or verifiable work.",
        },
        {
          num: "03",
          title: "Skills assessment",
          text: "A practical test in your specialisation.",
        },
        {
          num: "04",
          title: "Expert interview",
          text: "A short conversation with a practitioner.",
        },
      ],
      titleWidth: 720,
      title: "The verification process",
    },
    {
      type: "note",
      inside: true,
      text: "Verification reviews skills and history. It does not guarantee a minimum number of projects.",
    },
    {
      type: "split",
      tone: "cream",
      pad: { top: 0 },
      title: "Start your verification",
      lead: ["Most verifications complete within a week."],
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
                name: "title",
                label: "Current or target role",
                kind: "text",
                placeholder: "e.g. Data Analyst",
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
                name: "link",
                label: "Portfolio, LinkedIn or GitHub",
                kind: "url",
                placeholder: "https://",
                required: true,
              },
              {
                name: "country",
                label: "Country",
                kind: "text",
                placeholder: "e.g. Nigeria",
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
          submit: "Start Verification",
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
