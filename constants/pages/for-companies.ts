import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "for-companies",
  template: "marketing-landing",
  title: "For Companies",
  description:
    "Post roles, pitch vetted professionals and hire in one pipeline with Cavaliers Jobs.",
  blocks: [
    {
      type: "layout",
      node: {
        t: "section",
        c: "fc-hero",
        k: [
          {
            t: "div",
            c: "glow1",
          },
          {
            t: "div",
            c: "wrap fc-hgrid",
            k: [
              {
                t: "div",
                k: [
                  {
                    t: "div",
                    c: "eyb",
                    k: ["Cavaliers Jobs · for hiring teams"],
                  },
                  {
                    t: "h1",
                    c: "h1",
                    k: ["Your best candidate isn’t looking"],
                  },
                  {
                    t: "p",
                    c: "lead",
                    k: [
                      "Post to the whole Cavaliers network, show the salary band, and reach vetted professionals who’ve said they’re open to the right move.",
                    ],
                  },
                  {
                    t: "div",
                    c: "btns",
                    k: [
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "/post-job",
                        k: ["Post your first role"],
                      },
                      {
                        t: "Button",
                        variant: "outline",
                        arrow: true,
                        href: "#demo",
                        k: ["Talk to sales"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fc-stats",
                    k: [
                      {
                        t: "div",
                        k: [
                          {
                            t: "b",
                            k: ["48h"],
                          },
                          {
                            t: "small",
                            k: ["review target for new applications"],
                          },
                        ],
                      },
                      {
                        t: "div",
                        k: [
                          {
                            t: "b",
                            k: ["95%"],
                          },
                          {
                            t: "small",
                            k: ["of shortlisted talent skills-assessed"],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fc-vis",
                k: [
                  {
                    t: "div",
                    c: "fc-card",
                    k: [
                      {
                        t: "div",
                        c: "fc-ch",
                        k: [
                          {
                            t: "small",
                            k: ["Top matches"],
                          },
                          {
                            t: "b",
                            k: ["Senior Backend Engineer"],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fc-m",
                        k: [
                          {
                            t: "span",
                            c: "av sm",
                            k: ["A"],
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "b",
                                k: ["Candidate · 9 yrs"],
                              },
                              {
                                t: "small",
                                k: ["Lagos · Python, Go"],
                              },
                            ],
                          },
                          {
                            t: "em",
                            k: ["94%"],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fc-m",
                        k: [
                          {
                            t: "span",
                            c: "av sm",
                            k: ["B"],
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "b",
                                k: ["Candidate · 7 yrs"],
                              },
                              {
                                t: "small",
                                k: ["Nairobi · Node.js, AWS"],
                              },
                            ],
                          },
                          {
                            t: "em",
                            k: ["91%"],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fc-m",
                        k: [
                          {
                            t: "span",
                            c: "av sm",
                            k: ["C"],
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "b",
                                k: ["Candidate · 11 yrs"],
                              },
                              {
                                t: "small",
                                k: ["Accra · Java, Kafka"],
                              },
                            ],
                          },
                          {
                            t: "em",
                            k: ["88%"],
                          },
                        ],
                      },
                      {
                        t: "p",
                        c: "fc-cap",
                        k: ["Illustration. Names stay hidden until a candidate says yes."],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "float fl",
                    a: {
                      style: "right:-14px;bottom:-26px",
                    },
                    k: [
                      {
                        t: "div",
                        c: "k",
                        k: ["Salary benchmark"],
                      },
                      {
                        t: "div",
                        c: "v",
                        k: ["$3.8k–$5.2k / mo"],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      type: "layout",
      node: {
        t: "div",
        c: "wrap fc-logos",
        k: [
          {
            t: "small",
            k: ["Where our talent works"],
          },
          {
            t: "div",
            k: [
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/greystar.png",
                      alt: "Greystar",
                      style: "height:24px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/flutterwave.png",
                      alt: "Flutterwave",
                      style: "height:20px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/mono.png",
                      alt: "Mono",
                      style: "height:14px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/opay.png",
                      alt: "OPay",
                      style: "height:22px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/capitalone.png",
                      alt: "Capital One",
                      style: "height:28px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/paystack.png",
                      alt: "Paystack",
                      style: "height:22px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/cowrywise.png",
                      alt: "Cowrywise",
                      style: "height:17px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/credpal.png",
                      alt: "CredPal",
                      style: "height:19px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/gtco.png",
                      alt: "GTCO",
                      style: "height:35px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/palmpay.png",
                      alt: "PalmPay",
                      style: "height:22px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/moniepoint.png",
                      alt: "Moniepoint",
                      style: "height:25px;width:auto",
                    },
                  },
                ],
              },
              {
                t: "span",
                k: [
                  {
                    t: "img",
                    a: {
                      src: "/assets/images/partners/firstbank.png",
                      alt: "FirstBank",
                      style: "height:27px;width:auto",
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Post with the salary band",
          text: "Paste a rough brief. Our AI writer drafts the role and shows a live salary benchmark while you edit.",
        },
        {
          num: "02",
          title: "Pitch your top matches",
          text: "See ranked, anonymous profiles with skills, projects and a short intro video. Invite the ones you like.",
        },
        {
          num: "03",
          title: "Hire in one pipeline",
          text: "Move people from applied to hired, message them and book interviews, all in one place.",
        },
      ],
      titleWidth: 720,
      title: "From first post to signed offer",
      lead: ["One pipeline from brief to hire, with recruiters on hand when you need them."],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Single post",
          plan: true,
          text: "One job, live for 30 days.",
          list: [
            "Standard listing",
            "Applicant tracking",
            "AI description writer",
            "Basic company page",
          ],
          price: {
            amount: "$49",
            note: "/month",
            yearly: "$39",
          },
          action: {
            label: "Post a Job",
            href: "/post-job",
            variant: "outline",
          },
        },
        {
          title: "Growth",
          plan: true,
          text: "For teams hiring every month.",
          list: [
            "Up to 10 active jobs",
            "Targeted promotion",
            "Premium employer page",
            "Match scores",
            "Candidate outreach",
          ],
          price: {
            amount: "$199",
            note: "/month",
            yearly: "$159",
          },
          tag: "Most popular",
          featured: true,
          action: {
            label: "Start Growth",
            href: "/get-started",
            variant: "yellow",
          },
        },
        {
          title: "Scale",
          plan: true,
          text: "For high-volume hiring.",
          list: [
            "Unlimited jobs",
            "Featured placement in Explore",
            "Team collaboration",
            "Priority support",
            "Shared Slack channel",
          ],
          price: {
            amount: "$499",
            note: "/month",
            yearly: "$399",
          },
          action: {
            label: "Talk to Sales",
            href: "#demo",
            variant: "outline",
          },
        },
      ],
      titleWidth: 860,
      title: "Start free and upgrade when you need reach",
      lead: ["Every plan includes applicant tracking and an employer page."],
      align: "center",
      billing: true,
      id: "pricing",
    },
    {
      type: "layout",
      node: {
        t: "section",
        c: "sec tight",
        a: { style: "padding-top:0" },
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fc-search",
                k: [
                  {
                    t: "div",
                    c: "fc-sbox",
                    k: [
                      {
                        t: "small",
                        k: ["Shortlist · ready for you"],
                      },
                      {
                        t: "div",
                        c: "fc-sl",
                        k: [
                          {
                            t: "i",
                            k: ["01"],
                          },
                          {
                            t: "span",
                            k: ["Reviewed by a recruiter"],
                          },
                          {
                            t: "svg",
                            a: {
                              width: "18",
                              height: "18",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#EDAC26",
                              "stroke-width": "2.4",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="M20 6 9 17l-5-5"/>',
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fc-sl",
                        k: [
                          {
                            t: "i",
                            k: ["02"],
                          },
                          {
                            t: "span",
                            k: ["Salary inside your band"],
                          },
                          {
                            t: "svg",
                            a: {
                              width: "18",
                              height: "18",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#EDAC26",
                              "stroke-width": "2.4",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="M20 6 9 17l-5-5"/>',
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fc-sl",
                        k: [
                          {
                            t: "i",
                            k: ["03"],
                          },
                          {
                            t: "span",
                            k: ["Said yes to an intro"],
                          },
                          {
                            t: "svg",
                            a: {
                              width: "18",
                              height: "18",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#EDAC26",
                              "stroke-width": "2.4",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="M20 6 9 17l-5-5"/>',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    k: [
                      {
                        t: "div",
                        c: "eyb",
                        a: {
                          style: "color:var(--y)",
                        },
                        k: ["Cavaliers Talent Search"],
                      },
                      {
                        t: "h2",
                        c: "h2",
                        k: ["Hand a role to our recruiters"],
                      },
                      {
                        t: "p",
                        c: "lead",
                        a: {
                          style: "margin-top:18px",
                        },
                        k: [
                          "We source, screen and shortlist. You see every move in the same pipeline and approve the offer. Priced per role, so ask us for a quote.",
                        ],
                      },
                      {
                        t: "div",
                        c: "btns",
                        k: [
                          {
                            t: "Button",
                            variant: "yellow",
                            arrow: true,
                            href: "/talent-search",
                            k: ["Start a search"],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      details: [
        {
          icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
          title: "Matched candidates",
          text: "A live look at talent for one of your open roles.",
        },
        {
          icon: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
          title: "Salary benchmark",
          text: "What the role pays in your market today.",
        },
      ],
      title: "See it with your own roles",
      lead: [
        "30 minutes with our team. We’ll show you matched candidates for one of your roles, what that role pays in your market, and pricing for teams.",
      ],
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
                name: "email",
                label: "Work email",
                kind: "email",
                placeholder: "you@company.com",
                required: true,
              },
            ],
            [
              {
                name: "company",
                label: "Company name",
                kind: "text",
                placeholder: "Your company",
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
                name: "size",
                label: "Team size",
                kind: "select",
                required: true,
                options: ["Hires in next 6 months: 1–5", "6–20", "21–50", "50+"],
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
          submit: "Request a demo",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "demo",
    },
    {
      type: "split",
      tone: "white",
      title: "What hiring teams ask us",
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
            q: "What does the 48-hour review target mean?",
            a: [
              "We aim for every applicant to hear back within 48 hours. If a team falls behind, we nudge them. It keeps candidates engaged and response rates high.",
            ],
          },
          {
            q: "Why can I only invite a few candidates at a time?",
            a: [
              "Limiting invitations keeps outreach personal. Candidates get fewer, better pitches, so they’re more likely to reply.",
            ],
          },
          {
            q: "Do I have to publish the salary?",
            a: [
              "We strongly recommend it. Roles with a salary band get more qualified applicants. You can mark a role confidential if needed.",
            ],
          },
          {
            q: "Can Cavaliers OS run the whole search?",
            a: [
              "Yes. Talent Search hands the role to our recruiters, who source, screen and shortlist while you approve every step.",
            ],
          },
          {
            q: "Is posting a job free?",
            a: [
              "You can create an employer page for free. Job listings start from a single post, with monthly plans for regular hiring.",
            ],
          },
          {
            q: "Can I hire remote and international talent?",
            a: [
              "Yes. You can post remote roles, and hire across borders through our Employer of Record service in supported countries.",
            ],
          },
          {
            q: "How are candidates matched to my role?",
            a: [
              "AI ranks profiles against your brief and explains each match. Your team reviews and decides. We never auto-reject on scores alone.",
            ],
          },
          {
            q: "Can my whole hiring team collaborate?",
            a: [
              "Yes. Invite colleagues, share notes and scorecards, and move candidates through stages together.",
            ],
          },
          {
            q: "Can I promote a role for more visibility?",
            a: [
              "Yes. Targeted promotion and featured placements put your role in front of more relevant professionals.",
            ],
          },
          {
            q: "What happens after I hire?",
            a: [
              "You can onboard, pay and manage your new hire with our EOR and HR & Workforce Platform, or keep using your own tools.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Post your first role today",
      lead: ["Reach professionals across Africa and beyond, and hire in one pipeline."],
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "yellow",
        },
        {
          label: "Talk to Sales",
          href: "#demo",
          variant: "ghost",
        },
      ],
    },
  ],
};
