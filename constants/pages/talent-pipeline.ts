import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "talent-pipeline",
  template: "employer-solution",
  title: "Talent Pipeline Development",
  description: "Talent pipeline development: start every hire with a shortlist.",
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
          label: "Talent Pipeline Development",
        },
      ],
      title: "Your next hire, **already on your list**",
      lead: "Save promising candidates, group them by role or skill, and keep them engaged, so the next time you open a vacancy you start with people you already know.",
      actions: [
        {
          label: "Build My Pipeline",
          href: "/get-started",
          variant: "green",
        },
        {
          label: "Talk to Us",
          href: "/contact",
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
          num: "01",
          title: "Great runners-up disappear",
          tint: true,
          text: "The second-best candidate for last month’s role is lost the moment it’s filled.",
        },
        {
          num: "02",
          title: "Reactive hiring",
          tint: true,
          text: "You only start searching when someone resigns, which is already too late.",
        },
        {
          num: "03",
          title: "No relationship",
          tint: true,
          text: "Candidates forget you if they never hear from you between roles.",
        },
      ],
      titleWidth: 720,
      title: "Every vacancy shouldn’t start from scratch",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          photo: "/assets/images/people/p6.jpg",
          title: "Saved candidates",
          text: "Keep strong applicants and sourced profiles in one place.",
          span: 4,
        },
        {
          icon: "i893406",
          title: "Talent pools",
          text: "Group people by role, skill, location or seniority.",
          span: 2,
        },
        {
          icon: "i91feca",
          title: "Tags & notes",
          text: "Remember why someone stood out and what they’re looking for.",
          span: 2,
        },
        {
          icon: "i471246",
          title: "Engagement campaigns",
          text: "Send updates, news and new roles to each pool.",
          span: 2,
        },
        {
          icon: "i7595b6",
          title: "Smart re-matching",
          text: "New vacancies are matched against your pipeline first.",
          span: 2,
        },
        {
          icon: "iecd9a7",
          title: "Consent built in",
          text: "Candidates choose to stay in touch, and can leave at any time.",
          span: 6,
        },
      ],
      titleWidth: 720,
      title: "Keep strong candidates warm for later roles",
    },
    {
      type: "pipeline",
      tone: "cream",
      titleWidth: 860,
      title: "From first contact to first day",
      lead: ["Move people forward whenever the right role opens."],
      align: "center",
      steps: ["Sourced", "Saved", "Engaged", "Interested", "Shortlisted", "Hired"],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Collect",
          text: "Save applicants and add sourced profiles.",
        },
        {
          num: "02",
          title: "Organise",
          text: "Create pools for your key roles.",
        },
        {
          num: "03",
          title: "Engage",
          text: "Stay in touch with timely, relevant updates.",
        },
        {
          num: "04",
          title: "Hire",
          text: "Open a role and start with a ready shortlist.",
        },
      ],
      titleWidth: 720,
      title: "Build a pipeline in four steps",
    },
    {
      type: "split",
      tone: "white",
      title: "Questions, answered",
      lead: ["Can’t find what you’re looking for? Our team is happy to help."],
      actions: [
        {
          label: "Contact Us",
          href: "/contact",
          variant: "outline",
        },
      ],
      side: {
        kind: "faq",
        items: [
          {
            q: "Where do pipeline candidates come from?",
            a: [
              "From your past applicants, people you source on the marketplace, referrals and event sign-ups.",
            ],
          },
          {
            q: "Is candidate consent required?",
            a: ["Yes. Candidates agree to be kept in touch and can opt out at any time."],
          },
          {
            q: "Which plans include pipelines?",
            a: ["Talent pipelines are included in the Growth and Scale plans."],
          },
          {
            q: "How is a pipeline different from a job post?",
            a: [
              "A job post attracts applicants for one role. A pipeline keeps a pool of interested, qualified candidates ready for future roles.",
            ],
          },
          {
            q: "Can I build pipelines for several roles?",
            a: ["Yes. Create separate pipelines for different teams, skills or locations."],
          },
          {
            q: "How do I stay in touch with pipeline candidates?",
            a: [
              "Send updates and invitations from your dashboard so candidates stay engaged until a role opens.",
            ],
          },
          {
            q: "Can I move a pipeline candidate into a live role?",
            a: ["Yes. Invite them to apply or add them directly to a vacancy’s shortlist."],
          },
          {
            q: "Can candidates leave a pipeline?",
            a: ["Yes. Candidates control their consent and can opt out at any time."],
          },
          {
            q: "Does building a pipeline cost extra?",
            a: ["Pipelines are included in selected plans. See Pricing for details."],
          },
          {
            q: "Who should use talent pipelines?",
            a: [
              "Any team that hires for similar roles regularly, or wants to hire faster when a position opens.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Stop starting from zero",
      lead: ["Build your first talent pool today."],
      actions: [
        {
          label: "Build My Pipeline",
          href: "/get-started",
          variant: "yellow",
        },
        {
          label: "See Pricing",
          href: "/pricing",
          variant: "ghost",
        },
      ],
    },
  ],
};
