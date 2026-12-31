import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "job-promotion",
  template: "employer-solution",
  title: "Targeted Job Promotion",
  description: "Targeted job promotion: reach the professionals most likely to apply.",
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
          label: "Targeted Job Promotion",
        },
      ],
      title: "Put your vacancy where **qualified people** are looking",
      lead: "Promote your roles to professionals by skill, seniority, location and availability, across the Cavaliers OS network and selected partner channels.",
      actions: [
        {
          label: "Promote a Job",
          href: "/post-job",
          variant: "green",
        },
        {
          label: "See Plans",
          href: "#pricing",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/data.jpg",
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
          title: "Lost in the feed",
          tint: true,
          text: "New listings drop out of sight within days on busy job boards.",
        },
        {
          num: "02",
          title: "Wrong audience",
          tint: true,
          text: "Your ad reaches people who can’t do the job, and misses those who can.",
        },
        {
          num: "03",
          title: "No idea what works",
          tint: true,
          text: "Without data, you can’t tell which channels bring good applicants.",
        },
      ],
      titleWidth: 720,
      title: "Posting a job isn’t the same as being seen",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          photo: "/assets/images/people/p2.jpg",
          title: "Audience targeting",
          text: "Choose skills, experience level, location, remote preference and availability.",
          span: 4,
        },
        {
          icon: "i7595b6",
          title: "Network matching",
          text: "Your role is sent to matched professionals in their daily recommendations and alerts.",
          span: 2,
        },
        {
          icon: "i48cd29",
          title: "Featured placement",
          text: "Stay at the top of relevant job board categories for longer.",
          span: 2,
        },
        {
          icon: "i24cfea",
          title: "Partner channels",
          text: "Extend reach to selected communities, universities and professional groups.",
          span: 2,
        },
        {
          icon: "i44f264",
          title: "Employer branding",
          text: "Your logo, story and benefits travel with every promoted role.",
          span: 2,
        },
        {
          icon: "i149ad4",
          title: "Performance tracking",
          text: "Impressions, views, applications and quality, by channel.",
          span: 6,
        },
      ],
      titleWidth: 720,
      title: "Where your job gets promoted",
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Pick a role",
          text: "Choose any active job post.",
        },
        {
          num: "02",
          title: "Set your audience",
          text: "Skills, level, location and work type.",
        },
        {
          num: "03",
          title: "Choose a budget",
          text: "Fixed packages, no bidding.",
        },
        {
          num: "04",
          title: "Track results",
          text: "See who viewed and applied, and adjust.",
        },
      ],
      titleWidth: 720,
      title: "Launch a promotion in minutes",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Boost",
          plan: true,
          text: "Seven days of extra visibility.",
          list: ["Featured in category", "Matched alerts", "Basic analytics"],
          price: {
            amount: "$29",
            note: "per role",
            yearly: "$29",
          },
          action: {
            label: "Boost a Role",
            href: "/post-job",
            variant: "outline",
          },
        },
        {
          title: "Targeted",
          plan: true,
          text: "Fourteen days, precisely targeted.",
          list: [
            "Everything in Boost",
            "Audience targeting",
            "Employer branding",
            "Full analytics",
          ],
          price: {
            amount: "$79",
            note: "per role",
            yearly: "$79",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Choose Targeted",
            href: "/post-job",
            variant: "yellow",
          },
        },
        {
          title: "Spotlight",
          plan: true,
          text: "Thirty days on every channel.",
          list: [
            "Everything in Targeted",
            "Partner channels",
            "Homepage spotlight",
            "Priority support",
          ],
          price: {
            amount: "$149",
            note: "per role",
            yearly: "$149",
          },
          action: {
            label: "Choose Spotlight",
            href: "/post-job",
            variant: "outline",
          },
        },
      ],
      titleWidth: 860,
      title: "Promotion packages",
      align: "center",
      id: "pricing",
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
            q: "Can I promote a role I already posted?",
            a: ["Yes. Any active job can be promoted at any time."],
          },
          {
            q: "What do partner channels include?",
            a: [
              "Selected professional communities, universities and newsletters. The list depends on your role and location.",
            ],
          },
          {
            q: "Do I pay per click?",
            a: ["No. Packages have a fixed price, so you always know the cost upfront."],
          },
          {
            q: "Where are promoted jobs shown?",
            a: [
              "Promoted roles get priority placement on Cavaliers OS and can be shared through partner and social channels.",
            ],
          },
          {
            q: "How long does a promotion run?",
            a: [
              "You choose the promotion period when you set it up, and you can extend it from your dashboard.",
            ],
          },
          {
            q: "Can I target candidates by location?",
            a: [
              "Yes. Focus your promotion on the cities, countries or remote markets you want to reach.",
            ],
          },
          {
            q: "Can I target by skills or job function?",
            a: [
              "Yes. Promotions can be aimed at professionals with the skills and experience your role needs.",
            ],
          },
          {
            q: "Will I see promotion results?",
            a: ["Yes. Track views, clicks and applications for each promoted role."],
          },
          {
            q: "Is promotion right for hard-to-fill roles?",
            a: [
              "It helps more people see the role. For very specialised positions, our recruiters can also search for you.",
            ],
          },
          {
            q: "Can I stop a promotion early?",
            a: ["Yes. Pause or end a promotion at any time from your dashboard."],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Give your role the audience it deserves",
      lead: ["Promote in minutes."],
      actions: [
        {
          label: "Promote a Job",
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
