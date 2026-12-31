import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "linkedin-ghostwriting",
  template: "career-service",
  title: "LinkedIn Ghostwriting",
  description: "LinkedIn ghostwriting service.",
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
          label: "LinkedIn Ghostwriting",
        },
      ],
      title: "Show up on LinkedIn **consistently**, in your voice",
      lead: "Our writers create posts, articles and profile content that build your reputation, attract recruiters and open doors, while you focus on your work.",
      actions: [
        {
          label: "Start Ghostwriting",
          href: "#apply",
          variant: "green",
        },
        {
          label: "LinkedIn AI Agents",
          href: "/ai-linkedin",
          variant: "outline",
        },
      ],
      image: "/assets/images/people/p2.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "This week",
          value: "3 posts scheduled",
          sub: "Approved by you",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Profile views",
          value: "Trending up",
          progress: 78,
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
          icon: "ia1aaca",
          title: "Thought-leadership posts",
          text: "Insights from your experience.",
        },
        {
          icon: "i5a4c79",
          title: "Career stories",
          text: "Lessons, wins and milestones.",
        },
        {
          icon: "iedaa71",
          title: "Articles & newsletters",
          text: "Longer pieces that build authority.",
        },
        {
          icon: "iedfb2b",
          title: "Profile rewrite",
          text: "Headline, about and experience.",
        },
        {
          icon: "i7595b6",
          title: "Comment strategy",
          text: "Engage the right conversations.",
        },
        {
          icon: "i4e18c9",
          title: "Content calendar",
          text: "A plan you approve each month.",
        },
      ],
      titleWidth: 720,
      title: "What we write",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Voice interview",
          text: "We learn how you think and speak.",
        },
        {
          num: "02",
          title: "Content plan",
          text: "Topics agreed each month.",
        },
        {
          num: "03",
          title: "Drafts for approval",
          text: "Nothing goes live without your OK.",
        },
        {
          num: "04",
          title: "Publish & refine",
          text: "We track what resonates.",
        },
      ],
      titleWidth: 720,
      title: "How it works",
    },
    {
      type: "split",
      tone: "cream",
      title: "Start your LinkedIn ghostwriting",
      lead: ["Tell us about your goals."],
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
                name: "link",
                label: "Portfolio, LinkedIn or GitHub",
                kind: "url",
                placeholder: "https://",
                required: true,
              },
            ],
            [
              {
                name: "goals",
                label: "Your career goals",
                kind: "textarea",
                placeholder: "Where do you want to be in 12 months?",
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
