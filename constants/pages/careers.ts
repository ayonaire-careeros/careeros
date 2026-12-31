import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "careers",
  template: "company",
  title: "Careers",
  description: "Careers at Cavaliers OS.",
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
          label: "Careers",
        },
      ],
      title: "Help us change how the world **works**",
      lead: "We’re a remote-first team building the platform we always wanted to use. If you care about people, craft and impact, you’ll fit right in.",
      actions: [
        {
          label: "See Open Roles",
          href: "#browse",
          variant: "green",
        },
        {
          label: "Our Mission",
          href: "/mission",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/eng.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Remote-first",
          value: "Work from anywhere",
          sub: "Across 6 time zones",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "We’re hiring",
          value: "Open roles below",
          progress: 100,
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
          icon: "i9a792d",
          title: "Real ownership",
          tint: true,
          text: "Small teams, big problems, and the trust to solve them your way.",
        },
        {
          icon: "icd4dbc",
          title: "Learning budget",
          tint: true,
          text: "Annual budget for courses, books and conferences.",
        },
        {
          icon: "i91feca",
          title: "Flexible hours",
          tint: true,
          text: "Work when you do your best work, with core overlap hours.",
        },
        {
          icon: "i24cfea",
          title: "Health cover",
          tint: true,
          text: "Health insurance for you and your dependants, where available.",
        },
        {
          icon: "i7ad64d",
          title: "Home office setup",
          tint: true,
          text: "Equipment allowance so you can work comfortably.",
        },
        {
          icon: "i66f7a7",
          title: "Time to recharge",
          tint: true,
          text: "Generous leave, plus the week between Christmas and New Year off.",
        },
      ],
      titleWidth: 720,
      title: "Why work here",
    },
    {
      type: "jobs",
      id: "browse",
      tone: "cream",
      titleWidth: 720,
      title: "Open roles",
      lead: ["Don’t meet every requirement? Apply anyway. We hire for potential."],
      jobs: [
        {
          title: "Senior full-stack engineer",
          meta: ["Engineering", "Remote (Africa)", "Full time"],
          href: "/contact",
        },
        {
          title: "Machine learning engineer",
          meta: ["AI", "Remote", "Full time"],
          href: "/contact",
        },
        {
          title: "Product designer",
          meta: ["Design", "Remote", "Full time"],
          href: "/contact",
        },
        {
          title: "Talent partner, tech",
          meta: ["Recruitment", "Lagos / Remote", "Full time"],
          href: "/contact",
        },
        {
          title: "Career coach",
          meta: ["Career Services", "Remote", "Full time"],
          href: "/contact",
        },
        {
          title: "HR platform customer success manager",
          meta: ["Customer Success", "Nairobi / Remote", "Full time"],
          href: "/contact",
        },
      ],
    },
    {
      type: "cta",
      title: "Don’t see your role?",
      lead: ["Send us your profile anyway. We’re always glad to meet great people."],
      actions: [
        {
          label: "Send Your Profile",
          href: "/contact",
          variant: "yellow",
        },
      ],
    },
  ],
};
