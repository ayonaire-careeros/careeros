import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "internships",
  template: "directory",
  title: "Internship Marketplace",
  description: "Internship Marketplace: virtual, physical and AI agency internships.",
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
          label: "Internship Marketplace",
        },
      ],
      title: "Get the experience employers **keep asking for**",
      lead: "Virtual, physical and AI agency internships with partner organisations. Build practical skills, real proof of work and a stronger portfolio.",
      actions: [
        {
          label: "Browse Internships",
          href: "#browse",
          variant: "green",
        },
        {
          label: "Apply Now",
          href: "#apply",
          variant: "outline",
        },
      ],
      chips: ["Virtual", "Physical", "AI agency"],
      image: "/assets/images/people/p3.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Internship",
          value: "Data Analyst · Virtual",
          sub: "12 weeks",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Proof of work",
          value: "3 deliverables shipped",
          progress: 60,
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
          icon: "i5acc57",
          title: "Virtual internships",
          text: "Remote, structured internships with partner organisations. Gain practical experience and workplace skills from anywhere.",
        },
        {
          icon: "i98fa9b",
          title: "Physical internships",
          text: "On-site placements with partner startups, businesses and reputable organisations.",
        },
        {
          icon: "icd4dbc",
          title: "AI agency internships",
          text: "Supervised work inside the Ayonaire AI Solutions Agency for qualified talent, subject to available projects and capacity.",
        },
      ],
      titleWidth: 720,
      title: "Three ways to gain experience",
    },
    {
      type: "directory",
      titleWidth: 720,
      title: "Available internships",
      lead: ["Every listing shows cost, duration and eligibility upfront."],
      tone: "cream",
      id: "browse",
      spec: {
        source: "internships",
        search: "Search internships…",
        selects: [],
        pillKey: "cat",
        pills: ["All", "Virtual", "Physical", "AI Agency"],
        count: "internships",
        empty: "No matches yet. Try a different search or clear a filter.",
      },
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          photo: "/assets/images/photos/eng.jpg",
          title: "Practical work experience",
          text: "Real tasks, real deadlines.",
          span: 4,
        },
        {
          icon: "i7ad64d",
          title: "Portfolio development",
          text: "Work you can show.",
          span: 2,
        },
        {
          icon: "i9a792d",
          title: "Proof of work",
          text: "Evidence employers can verify.",
          span: 2,
        },
        {
          icon: "ic6f087",
          title: "Workplace readiness",
          text: "How professional teams operate.",
          span: 2,
        },
        {
          icon: "i149ad4",
          title: "Industry exposure",
          text: "Inside view of how industries work.",
          span: 2,
        },
        {
          icon: "i893406",
          title: "Collaboration & teamwork",
          text: "Work with peers and supervisors.",
          span: 3,
        },
        {
          icon: "ie41bf0",
          title: "Professional communication",
          text: "Updates, reviews and presentations.",
          span: 3,
        },
        {
          icon: "i7b79ad",
          title: "Verified experience records",
          text: "Where applicable.",
          span: 6,
        },
      ],
      titleWidth: 720,
      title: "What you walk away with",
    },
    {
      type: "steps",
      columns: 3,
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Explore",
          text: "Browse categories and opportunities.",
        },
        {
          num: "02",
          title: "Choose",
          text: "Select an internship and review eligibility and terms.",
        },
        {
          num: "03",
          title: "Apply",
          text: "Complete the application form.",
        },
        {
          num: "04",
          title: "Assessment",
          text: "We review your application and eligibility.",
        },
        {
          num: "05",
          title: "Selection & onboarding",
          text: "Qualified applicants move forward.",
        },
        {
          num: "06",
          title: "Complete & record",
          text: "Finish the programme and receive completion records where available.",
        },
      ],
      titleWidth: 720,
      title: "The application process",
    },
    {
      type: "table",
      tone: "white",
      titleWidth: 720,
      title: "Programme information",
      lead: ["Every internship listing shows these details clearly before you apply."],
      head: ["What you’ll see", "Details"],
      rows: [
        ["Cost", "Whether it’s free, participant-paid or offers compensation"],
        ["Fees", "Programme fees, where applicable"],
        ["Duration", "Typically 8–16 weeks"],
        ["Format", "Virtual or physical participation"],
        ["Eligibility", "Skills, background and availability required"],
        ["Outcomes", "Expected learning and work outcomes"],
        ["Supervision", "Who supervises you and how"],
        ["Completion", "Requirements and whether a certificate or record is provided"],
      ],
    },
    {
      type: "split",
      tone: "cream",
      title: "Apply for an internship",
      lead: [
        "We assess foundational skills, background, project experience, readiness, availability and commitment.",
      ],
      side: {
        kind: "form",
        form: {
          segments: ["Virtual", "Physical", "AI agency"],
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
                placeholder: "+234 800 000 0000",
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
            [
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
              {
                name: "avail",
                label: "Availability",
                kind: "select",
                required: true,
                options: ["Full time", "Part time", "Weekends only", "Flexible"],
              },
            ],
            [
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
          submit: "Submit Application",
          success: {
            title: "Thank you, we’ve got it",
            text: "We’ll review your eligibility and get back to you within five business days.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "note",
      text: "Internship participation, successful completion and employment placement are different outcomes. Completing an internship does not guarantee a job offer. Industry-Ready Projects are a separate product.",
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
            q: "Are internships paid?",
            a: [
              "It depends on the programme. Each listing shows whether it’s free, participant-paid or offers a stipend.",
            ],
          },
          {
            q: "Who can apply?",
            a: [
              "Students, graduates, career changers and professionals who need practical experience.",
            ],
          },
          {
            q: "Will I get a certificate?",
            a: [
              "Many programmes provide completion records or evidence of experience. Each listing says what’s provided.",
            ],
          },
          {
            q: "Can my company offer internships?",
            a: ["Yes. Partner organisations can post internships and select candidates."],
          },
          {
            q: "What types of internships are available?",
            a: [
              "Virtual, physical and AI agency internships, depending on the opportunity and location.",
            ],
          },
          {
            q: "How long do internships last?",
            a: ["Each listing shows its duration. Most run for a fixed number of weeks or months."],
          },
          {
            q: "Can I do an internship while studying or working?",
            a: [
              "Many virtual internships are flexible. Check the time commitment listed on each opportunity.",
            ],
          },
          {
            q: "How are interns supervised?",
            a: [
              "Internships include supervision and structured tasks, so you get feedback on real work.",
            ],
          },
          {
            q: "Will completing an internship guarantee me a job?",
            a: [
              "No. Internships build experience and evidence of your skills, but they don’t guarantee employment.",
            ],
          },
          {
            q: "How do I apply?",
            a: [
              "Create a free profile, browse internship listings and apply to the ones that match your goals.",
            ],
          },
        ],
      },
    },
  ],
};
