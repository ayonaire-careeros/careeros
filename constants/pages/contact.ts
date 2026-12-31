import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "contact",
  template: "company",
  title: "Contact Us",
  description: "Contact the Cavaliers OS team.",
  blocks: [
    {
      type: "hero",
      variant: "center",
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Contact Us",
        },
      ],
      title: "Let’s **talk**",
      lead: "Hiring, partnering, or planning your next career move? Send us a message and the right person will get back to you within one business day.",
      actions: [],
      chips: ["Sales & hiring", "Career services", "Partnerships", "Support"],
    },
    {
      type: "split",
      tone: "white",
      details: [
        {
          icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
          title: "Email",
          text: "hello@cavaliersos.com",
        },
        {
          icon: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
          title: "Phone / WhatsApp",
          text: "+234 800 000 0000",
        },
        {
          icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
          title: "Office hours",
          text: "Monday to Friday, 9am–6pm WAT",
        },
      ],
      title: "Send us a message",
      lead: ["Tell us a little about what you need."],
      side: {
        kind: "form",
        form: {
          segments: ["I’m hiring", "I’m a professional", "Partnership"],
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
                name: "company",
                label: "Company name",
                kind: "text",
                optional: true,
                placeholder: "Your company",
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
          submit: "Send Message",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          title: "Start a talent search",
          text: "Share a role brief and get a shortlist.",
          link: {
            label: "Start hiring",
            href: "/talent-search",
          },
        },
        {
          icon: "i9a792d",
          title: "Book a product demo",
          text: "See the HR & Workforce platform in action.",
          link: {
            label: "Book a demo",
            href: "/hr",
          },
        },
        {
          icon: "ic2e545",
          title: "Get career help",
          text: "Talk to a coach or reviewer.",
          link: {
            label: "Explore services",
            href: "/career-coaching",
          },
        },
      ],
      titleWidth: 720,
      title: "Looking for something specific?",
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
            q: "What is Cavaliers OS?",
            a: [
              "Cavaliers OS is one connected platform for hiring, careers and workforce management. Employers use it to attract, hire, employ and manage people. Professionals use it to find work, get job-ready and grow their careers.",
            ],
          },
          {
            q: "Who is it for?",
            a: [
              "Startups, growing companies, enterprises and agencies hiring talent, and the professionals, graduates and freelancers looking for their next opportunity.",
            ],
          },
          {
            q: "Do I have to use every product?",
            a: [
              "No. Every product works on its own. Start with the one you need and add more later. They share one account, so nothing has to be set up twice.",
            ],
          },
          {
            q: "Which countries do you support?",
            a: [
              "We focus on Africa and the global companies that hire from it. Employer of Record and payroll coverage depends on the countries we and our partners support, so ask us about yours.",
            ],
          },
          {
            q: "How quickly will you reply?",
            a: ["We aim to reply within one business day."],
          },
          {
            q: "Can I book a call instead of sending a message?",
            a: ["Yes. Choose Schedule a Call and pick a time that suits you."],
          },
          {
            q: "I’m a job seeker. Who should I contact?",
            a: [
              "Use the form and choose the professional option, or email hello@cavaliersos.com. Our team will point you to the right place.",
            ],
          },
          {
            q: "How do I report a suspicious job or message?",
            a: [
              "Contact support with the details. We review every report and take action on accounts that break our rules.",
            ],
          },
          {
            q: "Can I request a product demo?",
            a: [
              "Yes. Tell us which products you’re interested in and we’ll arrange a walkthrough.",
            ],
          },
          {
            q: "Where are you based?",
            a: [
              "Our team is based in Lagos, Nigeria, and works with organisations and professionals across Africa and global markets.",
            ],
          },
        ],
      },
    },
  ],
};
