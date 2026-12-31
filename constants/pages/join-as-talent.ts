import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "join-as-talent",
  template: "company",
  title: "Join as Talent",
  description: "Join Cavaliers OS as a professional or freelancer.",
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
          label: "Join as Talent",
        },
      ],
      title: "Join the talent network and **get found by employers**",
      lead: "Create your professional profile, get reviewed by our team and start receiving matched opportunities.",
      actions: [
        {
          label: "Create My Profile",
          href: "#apply",
          variant: "green",
        },
        {
          label: "Why Join",
          href: "/why-join",
          variant: "outline",
        },
      ],
      image: "/assets/images/people/p3.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Review time",
          value: "Target: 48 hours",
          sub: "For complete profiles",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Profile",
          value: "Getting started",
          progress: 25,
        },
      ],
    },
    {
      type: "split",
      tone: "white",
      title: "Create your profile",
      lead: ["Registration is free. Approval keeps the network trusted."],
      side: {
        kind: "form",
        form: {
          segments: ["Job seeker", "Freelancer", "Both"],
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
                name: "phone",
                label: "Phone / WhatsApp",
                kind: "tel",
                optional: true,
                placeholder: "+234 800 000 0000",
              },
              {
                name: "country",
                label: "Country",
                kind: "text",
                placeholder: "e.g. Nigeria",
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
                name: "avail",
                label: "Availability",
                kind: "select",
                required: true,
                options: ["Full time", "Part time", "Weekends only", "Flexible"],
              },
              {
                name: "link",
                label: "Portfolio, LinkedIn or GitHub",
                kind: "url",
                optional: true,
                placeholder: "https://",
              },
            ],
            [
              {
                name: "goals",
                label: "Your career goals",
                kind: "textarea",
                optional: true,
                placeholder: "Where do you want to be in 12 months?",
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
          submit: "Submit My Application",
          success: {
            title: "Application received",
            text: "Our team will review your profile, usually within 48 hours. We’ll email you as soon as you’re approved.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Submit",
          text: "Complete your application.",
        },
        {
          num: "02",
          title: "Review & verification",
          text: "We check your details.",
        },
        {
          num: "03",
          title: "Decision",
          text: "Approved, or advised on what to improve.",
        },
        {
          num: "04",
          title: "Dashboard access",
          text: "Start matching and applying.",
        },
      ],
      titleWidth: 720,
      title: "What happens next",
    },
    {
      type: "note",
      inside: true,
      text: "Registration does not mean automatic approval. Target approval time is 48 hours, subject to our review process.",
    },
  ],
};
