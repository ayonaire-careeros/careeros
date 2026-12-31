import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "marketplace",
  template: "marketing-landing",
  title: "Freelancing Platform",
  description:
    "Hire vetted freelance developers, designers, data and AI specialists, marketers and virtual assistants from Africa and global markets. Self-serve or fully managed.",
  blocks: [
    {
      type: "layout",
      node: {
        t: "section",
        c: "fl-hero",
        k: [
          {
            t: "div",
            c: "glow1",
          },
          {
            t: "div",
            c: "wrap fl-hg",
            k: [
              {
                t: "div",
                k: [
                  {
                    t: "nav",
                    c: "fl-sw",
                    a: {
                      "data-on": "0",
                      "aria-label": "Choose your path",
                    },
                    k: [
                      {
                        t: "span",
                        c: "fl-swk",
                        a: {
                          "aria-hidden": "true",
                        },
                      },
                      {
                        t: "a",
                        c: "on",
                        a: {
                          href: "/marketplace",
                          "data-sw": "0",
                          "aria-current": "page",
                        },
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
                          },
                          "I’m hiring",
                        ],
                      },
                      {
                        t: "a",
                        a: {
                          href: "/for-freelancers",
                          "data-sw": "1",
                        },
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
                          },
                          "I’m a freelancer",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-pill",
                    k: [
                      {
                        t: "i",
                      },
                      "VETTED FREELANCE TALENT · AFRICA & GLOBAL",
                    ],
                  },
                  {
                    t: "h1",
                    c: "fl-h1",
                    k: [
                      "Freelancers you can ",
                      {
                        t: "span",
                        c: "fl-mark",
                        k: ["trust"],
                      },
                      " with the work",
                    ],
                  },
                  {
                    t: "p",
                    c: "lead fl-lead",
                    k: [
                      "Developers, designers, data and AI specialists, marketers and virtual assistants. Each one is reviewed, tested and reference-checked before they join. Hire directly, or let us manage the whole engagement.",
                    ],
                  },
                  {
                    t: "form",
                    c: "fl-search",
                    a: {
                      action: "hire-marketplace.html",
                    },
                    k: [
                      {
                        t: "span",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "20",
                              height: "20",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#5B6B5D",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
                          },
                        ],
                      },
                      {
                        t: "input",
                        a: {
                          name: "q",
                          placeholder: "Try “React developer” or “Data analyst”…",
                          "aria-label": "Search talent",
                        },
                      },
                      {
                        t: "Button",
                        variant: "green",
                        arrow: false,
                        type: "submit",
                        k: ["Search talent"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-pop",
                    k: [
                      {
                        t: "span",
                        k: ["Popular:"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "Developers",
                        },
                        k: ["Developers"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "Product designers",
                        },
                        k: ["Product designers"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "Data analysts",
                        },
                        k: ["Data analysts"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "AI engineers",
                        },
                        k: ["AI engineers"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "Growth marketers",
                        },
                        k: ["Growth marketers"],
                      },
                      {
                        t: "button",
                        c: "fl-chip",
                        a: {
                          type: "button",
                          "data-q": "Virtual assistants",
                        },
                        k: ["Virtual assistants"],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-art",
                a: {
                  "aria-hidden": "true",
                },
                k: [
                  {
                    t: "div",
                    c: "fl-av a1",
                    k: [
                      {
                        t: "img",
                        a: {
                          src: "/assets/images/people/p2.jpg",
                          alt: "",
                        },
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-av a2",
                    k: [
                      {
                        t: "img",
                        a: {
                          src: "/assets/images/people/p1.jpg",
                          alt: "",
                        },
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-av a3",
                    k: [
                      {
                        t: "img",
                        a: {
                          src: "/assets/images/people/p5.jpg",
                          alt: "",
                        },
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-badge",
                    k: [
                      {
                        t: "b",
                        k: ["3-step"],
                      },
                      {
                        t: "span",
                        k: [
                          "vetting on every profile.",
                          {
                            t: "br",
                          },
                          "That’s the point.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-tag t1",
                    k: [
                      {
                        t: "svg",
                        a: {
                          width: "14",
                          height: "14",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "#0B5224",
                          "stroke-width": "2.6",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                        },
                        svg: '<path d="M20 6 9 17l-5-5"/>',
                      },
                      " Portfolio reviewed",
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-tag t2",
                    k: [
                      {
                        t: "svg",
                        a: {
                          width: "14",
                          height: "14",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "#0B5224",
                          "stroke-width": "2.6",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                        },
                        svg: '<path d="M20 6 9 17l-5-5"/>',
                      },
                      " Reference checked",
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
        t: "section",
        c: "fl-ready",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "span",
                k: ["BUILT FOR TEAMS IN"],
              },
              {
                t: "div",
                k: [
                  {
                    t: "b",
                    k: ["Fintech"],
                  },
                  {
                    t: "b",
                    k: ["Healthtech"],
                  },
                  {
                    t: "b",
                    k: ["E-commerce"],
                  },
                  {
                    t: "b",
                    k: ["Logistics"],
                  },
                  {
                    t: "b",
                    k: ["SaaS"],
                  },
                  {
                    t: "b",
                    k: ["Agencies"],
                  },
                  {
                    t: "b",
                    k: ["Edtech"],
                  },
                  {
                    t: "b",
                    k: ["NGOs"],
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
        t: "section",
        c: "sec",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-c",
                k: [
                  {
                    t: "div",
                    c: "eyb",
                    k: ["TWO WAYS TO WORK WITH US"],
                  },
                  {
                    t: "h2",
                    c: "h2",
                    k: ["Hire on your own or let us manage it"],
                  },
                  {
                    t: "p",
                    c: "lead",
                    a: {
                      style: "margin-top:14px;max-width:640px",
                    },
                    k: [
                      "Every freelancer passes the same vetting either way. The only choice is how involved you want us to be.",
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-ways",
                k: [
                  {
                    t: "div",
                    c: "fl-way",
                    k: [
                      {
                        t: "div",
                        c: "fl-k",
                        k: ["MARKETPLACE"],
                      },
                      {
                        t: "h3",
                        k: ["Self-serve"],
                      },
                      {
                        t: "p",
                        c: "fl-sub",
                        k: ["Browse, choose and hire directly."],
                      },
                      {
                        t: "p",
                        k: [
                          "Search vetted profiles with clear rates and availability. Message talent, agree the scope and start the same week. Contracts and payments run in the background.",
                        ],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#0B5224",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "Clear rates with no hidden markups",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#0B5224",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "Contracts, invoicing and payouts handled",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#0B5224",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "Free replacement within 14 days if it isn’t the right fit",
                            ],
                          },
                        ],
                      },
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "/hire-marketplace",
                        k: ["Browse talent"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-way dk",
                    k: [
                      {
                        t: "div",
                        c: "fl-k",
                        k: ["MANAGED · EMBEDDED"],
                      },
                      {
                        t: "h3",
                        k: ["Hands-off"],
                      },
                      {
                        t: "p",
                        c: "fl-sub",
                        k: ["Brief us. We run the work."],
                      },
                      {
                        t: "p",
                        k: [
                          "Tell us the outcome you need. We put together the right freelancer or a small team, embed them in your workflow, and stay accountable for delivery.",
                        ],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#EDAC26",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "A dedicated account lead on every engagement",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#EDAC26",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "Weekly delivery check-ins, so you don’t have to chase",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "16",
                                  height: "16",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#EDAC26",
                                  "stroke-width": "2.6",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              "Scale from one freelancer to a full team",
                            ],
                          },
                        ],
                      },
                      {
                        t: "Button",
                        variant: "yellow",
                        arrow: true,
                        href: "/embedded-teams",
                        k: ["How managed works"],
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
        t: "section",
        c: "sec cream",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-row",
                k: [
                  {
                    t: "h2",
                    c: "h2",
                    k: [
                      "What do you need ",
                      {
                        t: "span",
                        c: "fl-mark",
                        k: ["done"],
                      },
                      "?",
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-link",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: ["See all categories →"],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-cats",
                k: [
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["01"],
                      },
                      {
                        t: "b",
                        k: ["Software developers"],
                      },
                      {
                        t: "span",
                        k: ["Web, mobile and backend engineers who ship clean, tested code."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["02"],
                      },
                      {
                        t: "b",
                        k: ["Product & UI/UX designers"],
                      },
                      {
                        t: "span",
                        k: ["Interfaces, design systems and prototypes your users understand."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["03"],
                      },
                      {
                        t: "b",
                        k: ["Data analysts & scientists"],
                      },
                      {
                        t: "span",
                        k: ["Clean data, working dashboards and models you can trust."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["04"],
                      },
                      {
                        t: "b",
                        k: ["AI & machine learning engineers"],
                      },
                      {
                        t: "span",
                        k: ["LLM apps, automations and ML models built for production."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["05"],
                      },
                      {
                        t: "b",
                        k: ["Growth & digital marketers"],
                      },
                      {
                        t: "span",
                        k: ["Campaigns, content and funnels that bring in customers."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["06"],
                      },
                      {
                        t: "b",
                        k: ["Sales & business development"],
                      },
                      {
                        t: "span",
                        k: ["Outbound, account management and pipeline that keeps moving."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["07"],
                      },
                      {
                        t: "b",
                        k: ["Virtual assistants"],
                      },
                      {
                        t: "span",
                        k: ["Executive and operations support that gives you your week back."],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat",
                    a: {
                      href: "/hire-marketplace",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["08"],
                      },
                      {
                        t: "b",
                        k: ["Finance, HR & operations"],
                      },
                      {
                        t: "span",
                        k: [
                          "Bookkeeping, recruitment support and the processes behind the business.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "a",
                    c: "fl-cat more",
                    a: {
                      href: "/contact",
                    },
                    k: [
                      {
                        t: "em",
                        k: ["+"],
                      },
                      {
                        t: "b",
                        k: ["Don’t see your role?"],
                      },
                      {
                        t: "span",
                        k: ["We source to your brief. Tell us what you need →"],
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
        t: "section",
        c: "sec",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-row",
                k: [
                  {
                    t: "div",
                    k: [
                      {
                        t: "div",
                        c: "eyb",
                        k: ["THE MARKETPLACE"],
                      },
                      {
                        t: "h2",
                        c: "h2",
                        k: ["Meet some of our vetted talent"],
                      },
                      {
                        t: "p",
                        c: "lead",
                        a: {
                          style: "margin-top:14px;max-width:620px",
                        },
                        k: [
                          "Clear rates and real availability. Every profile has passed a portfolio review, a live work trial and a reference check.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-arr",
                    k: [
                      {
                        t: "button",
                        a: {
                          type: "button",
                          "data-fl": "-1",
                          "aria-label": "Previous",
                        },
                        k: ["←"],
                      },
                      {
                        t: "button",
                        a: {
                          type: "button",
                          "data-fl": "1",
                          "aria-label": "Next",
                        },
                        k: ["→"],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-track",
                a: {
                  "data-fltrack": true,
                },
                k: [
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p2.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["Tunde A."],
                          },
                          {
                            t: "span",
                            k: ["Full-stack developer"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["React"],
                              },
                              {
                                t: "i",
                                k: ["Node"],
                              },
                              {
                                t: "i",
                                k: ["AWS"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$35/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Available now",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/tunde-adeyemi",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "Tunde A.", "r": "Full-stack developer", "cat": "Engineering", "skills": ["React", "Node.js", "AWS"], "rate": "$35/hr", "avail": "Available now"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p1.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["Amina B."],
                          },
                          {
                            t: "span",
                            k: ["Product designer"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["Figma"],
                              },
                              {
                                t: "i",
                                k: ["UX research"],
                              },
                              {
                                t: "i",
                                k: ["Design systems"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$30/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Available next week",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/amina-bello",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "Amina B.", "r": "Product designer", "cat": "Product & Design", "skills": ["Figma", "UI/UX", "Design Systems"], "rate": "$30/hr", "avail": "Available next week"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p6.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["Kwame O."],
                          },
                          {
                            t: "span",
                            k: ["Data analyst"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["SQL"],
                              },
                              {
                                t: "i",
                                k: ["Power BI"],
                              },
                              {
                                t: "i",
                                k: ["Python"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$28/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Available now",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/kwame-owusu",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "Kwame O.", "r": "Data analyst", "cat": "Data", "skills": ["SQL", "Power BI", "Python"], "rate": "$28/hr", "avail": "Available now"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p3.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["Zainab K."],
                          },
                          {
                            t: "span",
                            k: ["AI engineer"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["LLMs"],
                              },
                              {
                                t: "i",
                                k: ["RAG"],
                              },
                              {
                                t: "i",
                                k: ["Python"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$45/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Part-time",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/zainab-kamara",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "Zainab K.", "r": "AI engineer", "cat": "AI & ML", "skills": ["LLMs", "RAG", "Python"], "rate": "$45/hr", "avail": "Part-time"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p5.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["Grace M."],
                          },
                          {
                            t: "span",
                            k: ["Growth marketer"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["Paid social"],
                              },
                              {
                                t: "i",
                                k: ["SEO"],
                              },
                              {
                                t: "i",
                                k: ["Email"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$25/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Available now",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/grace-mensah",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "Grace M.", "r": "Growth marketer", "cat": "Sales & Growth", "skills": ["Social Media", "SEO", "Email Marketing"], "rate": "$25/hr", "avail": "Available now"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "article",
                    c: "fl-t",
                    k: [
                      {
                        t: "div",
                        c: "fl-ti",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/t1.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "span",
                            c: "fl-av8",
                            k: [
                              {
                                t: "svg",
                                a: {
                                  width: "12",
                                  height: "12",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "#fff",
                                  "stroke-width": "3",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                },
                                svg: '<path d="M20 6 9 17l-5-5"/>',
                              },
                              " Vetted",
                            ],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "fl-tb",
                        k: [
                          {
                            t: "b",
                            k: ["David E."],
                          },
                          {
                            t: "span",
                            k: ["Sales development rep"],
                          },
                          {
                            t: "div",
                            c: "fl-sk",
                            k: [
                              {
                                t: "i",
                                k: ["Outbound"],
                              },
                              {
                                t: "i",
                                k: ["HubSpot"],
                              },
                              {
                                t: "i",
                                k: ["Cold email"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "fl-tm",
                            k: [
                              {
                                t: "strong",
                                k: ["$20/hr"],
                              },
                              {
                                t: "small",
                                k: [
                                  {
                                    t: "i",
                                  },
                                  "Available now",
                                ],
                              },
                            ],
                          },
                          {
                            t: "div",
                            c: "ft-acts",
                            k: [
                              {
                                t: "a",
                                c: "ft-b1",
                                a: {
                                  href: "/freelancers/david-eze",
                                },
                                k: ["View profile"],
                              },
                              {
                                t: "button",
                                c: "ft-b2",
                                a: {
                                  type: "button",
                                  "data-tmatch": true,
                                  "data-tm":
                                    '{"n": "David E.", "r": "Sales development rep", "cat": "Sales & Growth", "skills": ["Outbound", "HubSpot", "Cold Email"], "rate": "$20/hr", "avail": "Available now"}',
                                },
                                k: ["Match to a job"],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "p",
                c: "fl-note",
                k: ["Sample profiles shown for illustration."],
              },
              {
                t: "div",
                a: {
                  style: "margin-top:28px",
                },
                k: [
                  {
                    t: "Button",
                    variant: "green",
                    arrow: true,
                    href: "/hire-marketplace",
                    k: ["Browse all freelancers"],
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
        t: "section",
        c: "sec",
        a: { style: "padding-top:0" },
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-c",
                k: [
                  {
                    t: "div",
                    c: "eyb",
                    k: ["HOW IT WORKS"],
                  },
                  {
                    t: "h2",
                    c: "h2",
                    k: ["From brief to first deliverable in one week"],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-steps",
                k: [
                  {
                    t: "div",
                    c: "fl-st",
                    k: [
                      {
                        t: "em",
                        k: ["01"],
                      },
                      {
                        t: "h3",
                        k: ["Tell us the work"],
                      },
                      {
                        t: "p",
                        k: [
                          "Search the marketplace yourself, or send us a brief with the role, outcome and budget. It takes about ten minutes.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-st",
                    k: [
                      {
                        t: "em",
                        k: ["02"],
                      },
                      {
                        t: "h3",
                        k: ["Meet your match"],
                      },
                      {
                        t: "p",
                        k: [
                          "Get hand-picked profiles within 72 hours. Interview them if you like, or rely on the vetting and start.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-st",
                    k: [
                      {
                        t: "em",
                        k: ["03"],
                      },
                      {
                        t: "h3",
                        k: ["Work starts, we stay"],
                      },
                      {
                        t: "p",
                        k: [
                          "Contracts, payments and check-ins are handled. On managed engagements, we share responsibility for delivery.",
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-promise",
                k: [
                  {
                    t: "span",
                    k: ["OUR PROMISE"],
                  },
                  {
                    t: "p",
                    k: [
                      "Brief us on a Monday. Have a vetted freelancer working with your team by Friday.",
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
      title: "Fair questions",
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
            q: "How do you vet freelancers?",
            a: [
              "Three steps: a portfolio and track-record review by someone senior in the same field, a paid live work trial on a real task, and reference checks with past clients or managers. Only those who pass all three are listed.",
            ],
          },
          {
            q: "What does it cost?",
            a: [
              "On the marketplace you pay the freelancer’s listed rate plus a flat platform fee, with no hidden markups. Managed engagements are priced per outcome after a short scoping call. See Pricing for details.",
            ],
          },
          {
            q: "What if a freelancer isn’t the right fit?",
            a: [
              "Tell us within 14 days and we’ll replace them at no extra cost. On managed engagements, your account lead reviews progress weekly and raises issues early.",
            ],
          },
          {
            q: "How fast can someone start?",
            a: [
              "Marketplace hires usually start within the week. Managed engagements get matched profiles within 72 hours and a kickoff within five business days.",
            ],
          },
          {
            q: "Who owns the work and the data?",
            a: [
              "You do. Code, designs, documents and data stay in your tools and accounts. Intellectual property transfers to you on payment, and an NDA is included by default.",
            ],
          },
          {
            q: "Can I hire freelancers outside my country?",
            a: [
              "Yes. Cavaliers OS connects you with talent across Africa and global markets, and handles cross-border contracts and payouts.",
            ],
          },
          {
            q: "How do payments work?",
            a: [
              "You fund each milestone or timesheet through Cavaliers OS. Freelancers are paid once work is approved, and you get a single invoice for everything.",
            ],
          },
          {
            q: "Can I hire a full team instead of one person?",
            a: [
              "Yes. Choose the managed option and we’ll put together a small team, such as a developer, designer and QA, under one account lead.",
            ],
          },
          {
            q: "Can a freelancer become a full-time employee?",
            a: [
              "Yes. You can convert a freelancer to a permanent hire through Cavaliers OS, including through our Employer of Record service in supported countries.",
            ],
          },
          {
            q: "How do I join as a freelancer?",
            a: [
              "Create a Talent / Professional account, build your profile and apply for vetting. Once you pass, your profile goes live on the marketplace.",
            ],
          },
          {
            q: "Do freelancers pay to join?",
            a: [
              "No. Creating a profile and applying for vetting is free. A service fee is taken only from paid work.",
            ],
          },
        ],
      },
    },
    {
      type: "layout",
      node: {
        t: "section",
        c: "sec tight",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-ctas",
                k: [
                  {
                    t: "div",
                    c: "fl-cta",
                    k: [
                      {
                        t: "span",
                        k: ["FOR COMPANIES"],
                      },
                      {
                        t: "h3",
                        k: ["Tell us the work and we’ll find the people"],
                      },
                      {
                        t: "p",
                        k: ["A 15-minute call is all it takes to scope your first engagement."],
                      },
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "/post-job",
                        k: ["Post a job"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fl-cta dk",
                    k: [
                      {
                        t: "span",
                        k: ["FOR FREELANCERS"],
                      },
                      {
                        t: "h3",
                        k: ["Good at what you do? Prove it"],
                      },
                      {
                        t: "p",
                        k: [
                          "Join our vetted network. Better clients, fair rates and no chasing invoices.",
                        ],
                      },
                      {
                        t: "Button",
                        variant: "yellow",
                        arrow: true,
                        href: "/join-as-talent",
                        k: ["Sign up as talent"],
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
  ],
};
