import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "cv-writing",
  template: "career-service",
  title: "CV Writing",
  description: "Professional CV writing service.",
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
          label: "AI Career Support Agents",
          href: "/ai-agents",
        },
        {
          label: "CV Writing",
        },
      ],
      title: "A CV that gets you **the interview**",
      lead: "Professional writers turn your experience into a clear, results-focused CV that passes applicant tracking systems and impresses hiring managers.",
      actions: [
        {
          label: "Order My CV",
          href: "#pricing",
          variant: "green",
        },
        {
          label: "Free AI CV Check",
          href: "/ai-resume",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/form.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 86,
          rows: [
            {
              title: "Added 6 missing keywords",
              sub: "",
              score: "",
            },
            {
              title: "Quantified 3 achievements",
              sub: "",
              score: "",
            },
            {
              title: "Fixed ATS-unfriendly layout",
              sub: "",
              score: "",
            },
          ],
        },
      ],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Share your details",
          text: "Upload your current CV and target roles.",
        },
        {
          num: "02",
          title: "Writer consultation",
          text: "A short call to understand your story.",
        },
        {
          num: "03",
          title: "First draft",
          text: "Delivered within 5 business days.",
        },
        {
          num: "04",
          title: "Revisions",
          text: "Two rounds included until you’re happy.",
        },
      ],
      titleWidth: 720,
      title: "How it works",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i2554ca",
          title: "ATS-friendly format",
          text: "Clean layout that parsing systems can read.",
        },
        {
          icon: "i5a4c79",
          title: "Achievement-led writing",
          text: "Results, not just responsibilities.",
        },
        {
          icon: "ib0acdb",
          title: "Keyword optimisation",
          text: "Aligned to your target roles.",
        },
        {
          icon: "i496252",
          title: "Cover letter",
          text: "Included in Professional and Executive.",
        },
        {
          icon: "i19e80c",
          title: "LinkedIn alignment",
          text: "Matching headline and summary.",
        },
        {
          icon: "ia59cf3",
          title: "Editable files",
          text: "PDF and DOCX.",
        },
      ],
      titleWidth: 720,
      title: "What’s included",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Essential",
          plan: true,
          text: "For early-career professionals.",
          list: ["CV rewrite", "ATS check", "1 revision"],
          price: {
            amount: "$79",
            note: "one-off",
            yearly: "$79",
          },
          action: {
            label: "Order Essential",
            href: "/contact",
            variant: "outline",
          },
        },
        {
          title: "Professional",
          plan: true,
          text: "For mid-level professionals.",
          list: ["CV rewrite", "Cover letter", "LinkedIn headline & about", "2 revisions"],
          price: {
            amount: "$149",
            note: "one-off",
            yearly: "$149",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Order Professional",
            href: "/contact",
            variant: "yellow",
          },
        },
        {
          title: "Executive",
          plan: true,
          text: "For senior leaders.",
          list: [
            "Executive CV",
            "Cover letter",
            "Full LinkedIn rewrite",
            "Writer call",
            "Unlimited revisions for 30 days",
          ],
          price: {
            amount: "$299",
            note: "one-off",
            yearly: "$299",
          },
          action: {
            label: "Order Executive",
            href: "/contact",
            variant: "outline",
          },
        },
      ],
      titleWidth: 860,
      title: "CV writing packages",
      align: "center",
      id: "pricing",
    },
    {
      type: "note",
      text: "A professionally written CV improves how you present yourself but does not guarantee interviews or employment.",
    },
    {
      type: "cta",
      title: "Make your experience impossible to ignore",
      lead: ["Start today."],
      actions: [
        {
          label: "Order My CV",
          href: "#pricing",
          variant: "yellow",
        },
        {
          label: "Talk to a Writer",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
