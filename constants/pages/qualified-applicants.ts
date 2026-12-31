import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "qualified-applicants",
  template: "employer-solution",
  title: "Qualified Applicant Attraction",
  description: "Qualified applicant attraction: see the strongest candidates first.",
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
          label: "Attract",
          href: "/attract",
        },
        {
          label: "Qualified Applicant Attraction",
        },
      ],
      title: "Read fewer CVs and meet **better candidates**",
      lead: "Match scores, knockout questions and explainable screening bring the strongest applicants to the top, while your team keeps every decision.",
      actions: [
        {
          label: "Start Hiring",
          href: "/post-job",
          variant: "green",
        },
        {
          label: "See How It Works",
          href: "#how",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/process.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 94,
          rows: [
            {
              title: "Amara O.",
              sub: "7 yrs · Go, Kafka",
              score: "94%",
            },
            {
              title: "Kofi M.",
              sub: "5 yrs · Node, AWS",
              score: "89%",
            },
            {
              title: "Grace A.",
              sub: "6 yrs · Java, GCP",
              score: "85%",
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
          num: "01",
          title: "Hours lost to screening",
          tint: true,
          text: "Recruiters spend most of their week reading CVs that don’t fit.",
        },
        {
          num: "02",
          title: "Great people missed",
          tint: true,
          text: "Strong candidates get buried under a pile of irrelevant applications.",
        },
        {
          num: "03",
          title: "Inconsistent decisions",
          tint: true,
          text: "Different reviewers apply different standards to the same role.",
        },
      ],
      titleWidth: 720,
      title: "The problem isn’t too few applicants",
    },
    {
      type: "split",
      tone: "white",
      spaced: true,
      title: "How we bring the best to the top",
      lead: ["Clear signals your team can trust, check and override."],
      image: "/assets/images/photos/eng.jpg",
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Match score",
            text: "Each applicant is scored against the role’s must-have skills, experience and preferences.",
          },
          {
            num: "02",
            title: "Why they match",
            text: "A plain-language breakdown of strengths and gaps for every candidate.",
          },
          {
            num: "03",
            title: "Knockout questions",
            text: "Filter on essentials like right to work, location or certifications.",
          },
          {
            num: "04",
            title: "Skills assessments",
            text: "Optional short tests for the skills that matter most.",
          },
          {
            num: "05",
            title: "Structured review",
            text: "Shared scorecards keep every reviewer on the same standard.",
          },
          {
            num: "06",
            title: "Human decisions",
            text: "AI ranks and explains. Your team decides. No one is auto-rejected on a score alone.",
          },
        ],
      },
      id: "how",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i66f7a7",
          title: "Explainable",
          tint: true,
          text: "Every score shows the reasons behind it.",
        },
        {
          icon: "i893406",
          title: "Reviewable",
          tint: true,
          text: "Reviewers can adjust scores and add notes.",
        },
        {
          icon: "i91feca",
          title: "Bias-aware",
          tint: true,
          text: "Scores ignore names, photos and other protected details.",
        },
        {
          icon: "i24cfea",
          title: "Private",
          tint: true,
          text: "Candidate data is protected and never sold.",
        },
        {
          icon: "id89e2e",
          title: "Collaborative",
          tint: true,
          text: "Share shortlists and decide together.",
        },
        {
          icon: "icd4dbc",
          title: "Measurable",
          tint: true,
          text: "Track time to shortlist and quality of hire.",
        },
      ],
      titleWidth: 720,
      title: "Screening you can check and explain",
    },
    {
      type: "cta",
      title: "Spend your time on interviews, not inboxes",
      lead: ["Post a role and see who rises to the top."],
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "yellow",
        },
        {
          label: "Talk to Us",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
