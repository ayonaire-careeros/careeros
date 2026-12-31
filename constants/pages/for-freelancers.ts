import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "for-freelancers",
  template: "marketing-landing",
  title: "For Freelancers",
  description:
    "Find freelance projects that fit your skills, build a profile clients trust, and manage proposals, contracts and payments with Cavaliers OS.",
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
                      "data-on": "1",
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
                        a: {
                          href: "/marketplace",
                          "data-sw": "0",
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
                        c: "on",
                        a: {
                          href: "/for-freelancers",
                          "data-sw": "1",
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
                      "FREELANCE WITH CAVALIERS OS",
                    ],
                  },
                  {
                    t: "h1",
                    c: "fl-h1",
                    k: [
                      "Find work that ",
                      {
                        t: "span",
                        c: "fl-mark",
                        k: ["values"],
                      },
                      " what you do",
                    ],
                  },
                  {
                    t: "p",
                    c: "lead fl-lead",
                    k: [
                      "Your skills are worth more than a profile sitting online. Discover freelance projects, connect with clients, and find work that fits your experience, interests and availability.",
                    ],
                  },
                  {
                    t: "div",
                    c: "btns",
                    a: {
                      style: "margin-top:30px",
                    },
                    k: [
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "#find-work",
                        k: ["Find Work"],
                      },
                      {
                        t: "Button",
                        variant: "outline",
                        arrow: true,
                        href: "/join-as-talent",
                        k: ["Create Your Profile"],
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
                          src: "/assets/images/people/p3.jpg",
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
                          src: "/assets/images/people/p6.jpg",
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
                          src: "/assets/images/people/p1.jpg",
                          alt: "",
                        },
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-float f1",
                    k: [
                      {
                        t: "small",
                        k: ["NEW MATCH"],
                      },
                      {
                        t: "b",
                        k: ["RAG Chatbot project"],
                      },
                      {
                        t: "span",
                        k: ["$3,000 – $4,500 · Fixed price"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-float f2",
                    k: [
                      {
                        t: "small",
                        k: ["PROPOSAL"],
                      },
                      {
                        t: "b",
                        k: ["Sent to Payline Africa"],
                      },
                      {
                        t: "span",
                        c: "ff-bar",
                        k: [
                          {
                            t: "i",
                            a: {
                              style: "width:70%",
                            },
                          },
                        ],
                      },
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
                      " Profile 80% complete",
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
      type: "freelanceBoard",
      spaced: true,
      eyebrow: "FIND WORK",
      titleBefore: "Find projects that fit your",
      titleMark: "skills",
      lead: "Explore freelance and contract opportunities from clients looking for people with your experience. Search by role, browse different categories, and focus on projects that match the work you want to do.",
      id: "find-work",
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
                c: "ff-two",
                k: [
                  {
                    t: "div",
                    k: [
                      {
                        t: "div",
                        c: "eyb",
                        k: ["YOUR FREELANCE PROFILE"],
                      },
                      {
                        t: "h2",
                        c: "h2",
                        k: ["Give clients a clear picture of what you bring to the table"],
                      },
                      {
                        t: "p",
                        c: "lead",
                        a: {
                          style: "margin-top:16px",
                        },
                        k: [
                          "Your profile is often the first thing a potential client sees. Show them what you do, the experience you’ve gained, and the kind of projects you’re ready to take on.",
                        ],
                      },
                      {
                        t: "p",
                        a: {
                          style: "margin-top:14px;color:#5B6B5D;line-height:1.6",
                        },
                        k: [
                          "Add your skills, work experience, portfolio and professional details to help clients understand where you can make a difference.",
                        ],
                      },
                      {
                        t: "div",
                        a: {
                          style: "margin-top:26px",
                        },
                        k: [
                          {
                            t: "Button",
                            variant: "green",
                            arrow: true,
                            href: "/join-as-talent",
                            k: ["Complete My Profile"],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-prof",
                    k: [
                      {
                        t: "div",
                        c: "ff-ph",
                        k: [
                          {
                            t: "img",
                            a: {
                              src: "/assets/images/people/p1.jpg",
                              alt: "",
                            },
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "b",
                                k: ["Amina B."],
                              },
                              {
                                t: "span",
                                k: ["Product Designer · Lagos"],
                              },
                            ],
                          },
                          {
                            t: "em",
                            k: ["Available"],
                          },
                        ],
                      },
                      {
                        t: "div",
                        c: "ff-pc",
                        k: [
                          {
                            t: "span",
                            k: ["Profile strength"],
                          },
                          {
                            t: "b",
                            k: ["67%"],
                          },
                        ],
                      },
                      {
                        t: "span",
                        c: "ff-bar",
                        k: [
                          {
                            t: "i",
                            a: {
                              style: "width:67%",
                            },
                          },
                        ],
                      },
                      {
                        t: "ul",
                        c: "ff-pl",
                        k: [
                          {
                            t: "li",
                            c: "dn",
                            k: [
                              {
                                t: "i",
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
                                ],
                              },
                              "Professional Overview",
                            ],
                          },
                          {
                            t: "li",
                            c: "dn",
                            k: [
                              {
                                t: "i",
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
                                ],
                              },
                              "Skills & Expertise",
                            ],
                          },
                          {
                            t: "li",
                            c: "dn",
                            k: [
                              {
                                t: "i",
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
                                ],
                              },
                              "Work Experience",
                            ],
                          },
                          {
                            t: "li",
                            c: "dn",
                            k: [
                              {
                                t: "i",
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
                                ],
                              },
                              "Portfolio & Previous Projects",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "i",
                              },
                              "Education & Certifications",
                            ],
                          },
                          {
                            t: "li",
                            k: [
                              {
                                t: "i",
                              },
                              "Work Preferences",
                            ],
                          },
                        ],
                      },
                      {
                        t: "p",
                        c: "fl-note",
                        a: {
                          style: "margin-top:12px",
                        },
                        k: ["Example profile."],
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
                c: "fl-ways",
                a: {
                  style: "margin-top:0",
                },
                k: [
                  {
                    t: "div",
                    c: "fl-way",
                    k: [
                      {
                        t: "div",
                        c: "fl-k",
                        k: ["BUILD A STRONGER PROPOSAL"],
                      },
                      {
                        t: "h3",
                        k: ["Make every application count"],
                      },
                      {
                        t: "p",
                        k: [
                          "A good proposal is more than an introduction. It shows the client that you’ve understood the project and have a clear idea of how you can contribute.",
                        ],
                      },
                      {
                        t: "p",
                        k: [
                          "Get help organising your thoughts, explaining your experience and presenting a proposal that speaks directly to the client’s requirements.",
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
                              "Proposal Writing Assistance",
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
                              "Proposal Review",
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
                              "Profile Improvement",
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
                              "Project Scope Guidance",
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
                              "Pricing Support",
                            ],
                          },
                        ],
                      },
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "/ai-freelancer",
                        k: ["Improve My Proposal"],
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
                        k: ["KNOW WHAT YOUR WORK IS WORTH"],
                      },
                      {
                        t: "h3",
                        k: ["Set your rates with a clearer understanding of the project"],
                      },
                      {
                        t: "p",
                        k: [
                          "Pricing a project can be difficult, especially when the scope, timeline and expectations vary. Think through the work involved, understand the client’s requirements and set a rate that reflects your time and expertise.",
                        ],
                      },
                      {
                        t: "p",
                        k: [
                          "Use the available pricing and scope support to prepare for client discussions.",
                        ],
                      },
                      {
                        t: "div",
                        c: "ff-rate",
                        k: [
                          {
                            t: "div",
                            k: [
                              {
                                t: "small",
                                k: ["Scope"],
                              },
                              {
                                t: "b",
                                k: ["6 screens + prototype"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "small",
                                k: ["Estimate"],
                              },
                              {
                                t: "b",
                                k: ["48 hours"],
                              },
                            ],
                          },
                          {
                            t: "div",
                            k: [
                              {
                                t: "small",
                                k: ["Suggested range"],
                              },
                              {
                                t: "b",
                                k: ["$1,900 – $2,400"],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        t: "Button",
                        variant: "yellow",
                        arrow: true,
                        href: "/ai-freelancer",
                        k: ["Get Pricing Support"],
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
                    k: ["KEEP YOUR PROJECTS MOVING"],
                  },
                  {
                    t: "h2",
                    c: "h2",
                    k: ["Your work, conversations and agreements in one place"],
                  },
                  {
                    t: "p",
                    c: "lead",
                    a: {
                      style: "margin-top:14px",
                    },
                    k: [
                      "Finding a project is only the beginning. Keep track of the conversations, proposals and agreements that follow.",
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "ff-wsg",
                k: [
                  {
                    t: "div",
                    c: "ff-ws",
                    k: [
                      {
                        t: "span",
                        c: "ff-wi",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "22",
                              height: "22",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#0B5224",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
                          },
                        ],
                      },
                      {
                        t: "b",
                        k: ["My Workspaces"],
                      },
                      {
                        t: "p",
                        k: ["Keep your project-related work organised."],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-ws",
                    k: [
                      {
                        t: "span",
                        c: "ff-wi",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "22",
                              height: "22",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#0B5224",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
                          },
                        ],
                      },
                      {
                        t: "b",
                        k: ["My Proposals"],
                      },
                      {
                        t: "p",
                        k: [
                          "Review the proposals you’ve submitted and keep track of your applications.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-ws",
                    k: [
                      {
                        t: "span",
                        c: "ff-wi",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "22",
                              height: "22",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#0B5224",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
                          },
                        ],
                      },
                      {
                        t: "b",
                        k: ["Contracts"],
                      },
                      {
                        t: "p",
                        k: ["Access your freelance agreements and contract-related information."],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-ws",
                    k: [
                      {
                        t: "span",
                        c: "ff-wi",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "22",
                              height: "22",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#0B5224",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
                          },
                        ],
                      },
                      {
                        t: "b",
                        k: ["Messages"],
                      },
                      {
                        t: "p",
                        k: ["Stay in touch with clients and follow up on project discussions."],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-ws",
                    k: [
                      {
                        t: "span",
                        c: "ff-wi",
                        k: [
                          {
                            t: "svg",
                            a: {
                              width: "22",
                              height: "22",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "#0B5224",
                              "stroke-width": "1.9",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                            },
                            svg: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
                          },
                        ],
                      },
                      {
                        t: "b",
                        k: ["My Wallet"],
                      },
                      {
                        t: "p",
                        k: ["Access your wallet and payment-related information."],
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
        c: "sec ff-dk",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "ff-aih",
                k: [
                  {
                    t: "div",
                    k: [
                      {
                        t: "div",
                        c: "eyb",
                        a: {
                          style: "color:#EDAC26",
                        },
                        k: ["FREELANCER AI CAREER SUPPORT"],
                      },
                      {
                        t: "h2",
                        c: "h2",
                        a: {
                          style: "color:#fff",
                        },
                        k: ["A little help can make the next step easier"],
                      },
                    ],
                  },
                  {
                    t: "div",
                    k: [
                      {
                        t: "p",
                        c: "lead",
                        a: {
                          style: "color:#C9D6C3",
                        },
                        k: [
                          "From improving your profile to preparing a proposal, get practical assistance with the parts of freelancing that often take the most time.",
                        ],
                      },
                      {
                        t: "p",
                        a: {
                          style: "color:#C9D6C3;margin-top:12px",
                        },
                        k: [
                          "Use AI-powered support to work through your profile, project applications, pricing and client communication.",
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "ff-tools",
                k: [
                  {
                    t: "div",
                    c: "ff-tool",
                    k: [
                      {
                        t: "em",
                        k: ["01"],
                      },
                      {
                        t: "b",
                        k: ["Upwork Profile Advisor"],
                      },
                      {
                        t: "p",
                        k: [
                          "Get help presenting your skills and experience clearly on your Upwork profile.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-tool",
                    k: [
                      {
                        t: "em",
                        k: ["02"],
                      },
                      {
                        t: "b",
                        k: ["Proposal Writer & Reviewer"],
                      },
                      {
                        t: "p",
                        k: [
                          "Organise your ideas and improve how you respond to project opportunities.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-tool",
                    k: [
                      {
                        t: "em",
                        k: ["03"],
                      },
                      {
                        t: "b",
                        k: ["Pricing & Scope Assistant"],
                      },
                      {
                        t: "p",
                        k: [
                          "Think through project requirements, deliverables and pricing before making a proposal.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-tool",
                    k: [
                      {
                        t: "em",
                        k: ["04"],
                      },
                      {
                        t: "b",
                        k: ["Client Discovery Assistant"],
                      },
                      {
                        t: "p",
                        k: [
                          "Get support identifying the types of clients and projects that fit your services.",
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                a: {
                  style: "margin-top:30px",
                },
                k: [
                  {
                    t: "Button",
                    variant: "yellow",
                    arrow: true,
                    href: "/ai-freelancer",
                    k: ["Explore Freelancer AI Support"],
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
        a: { style: "padding-top:110px" },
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
                    k: ["From your profile to your next project"],
                  },
                  {
                    t: "p",
                    c: "lead",
                    a: {
                      style: "margin-top:14px",
                    },
                    k: [
                      "Getting started doesn’t have to be complicated. Set up your profile, explore available work and take the next step when you find a project that suits you.",
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "fl-steps ff-steps5",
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
                        k: ["Create your profile"],
                      },
                      {
                        t: "p",
                        k: [
                          "Tell clients what you do. Add your skills, experience and examples of your work.",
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
                        k: ["Explore opportunities"],
                      },
                      {
                        t: "p",
                        k: [
                          "Browse available freelance projects and contract roles. Use search and filters to find relevant work.",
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
                        k: ["Send a proposal"],
                      },
                      {
                        t: "p",
                        k: [
                          "Read the project requirements and explain how your experience fits the client’s needs.",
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
                        k: ["04"],
                      },
                      {
                        t: "h3",
                        k: ["Discuss the project"],
                      },
                      {
                        t: "p",
                        k: [
                          "Connect with the client, understand the expectations and discuss the scope of work.",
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
                        k: ["05"],
                      },
                      {
                        t: "h3",
                        k: ["Manage your work"],
                      },
                      {
                        t: "p",
                        k: [
                          "Keep track of your proposals, contracts, conversations and payment-related information through your workspace.",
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
                    c: "fl-c",
                    k: [
                      {
                        t: "div",
                        c: "eyb",
                        k: ["WORK ACROSS DIFFERENT SPECIALISATIONS"],
                      },
                      {
                        t: "h2",
                        c: "h2",
                        k: [
                          "Find projects that match the work you ",
                          {
                            t: "span",
                            c: "fl-mark",
                            k: ["do"],
                          },
                        ],
                      },
                      {
                        t: "p",
                        c: "lead",
                        a: {
                          style: "margin-top:14px",
                        },
                        k: [
                          "Freelance opportunities can come from different industries and areas of expertise. Explore the categories that reflect your skills and experience.",
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                t: "div",
                c: "ff-spg",
                k: [
                  {
                    t: "div",
                    c: "ff-spc",
                    k: [
                      {
                        t: "b",
                        k: ["Technology & Software"],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: ["Frontend Development"],
                          },
                          {
                            t: "li",
                            k: ["Backend Development"],
                          },
                          {
                            t: "li",
                            k: ["Full-Stack Development"],
                          },
                          {
                            t: "li",
                            k: ["Mobile App Development"],
                          },
                          {
                            t: "li",
                            k: ["Software Testing"],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-spc",
                    k: [
                      {
                        t: "b",
                        k: ["AI & Data"],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: ["AI & Machine Learning"],
                          },
                          {
                            t: "li",
                            k: ["Generative AI"],
                          },
                          {
                            t: "li",
                            k: ["Data Analysis"],
                          },
                          {
                            t: "li",
                            k: ["Data Science"],
                          },
                          {
                            t: "li",
                            k: ["Data Engineering"],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-spc",
                    k: [
                      {
                        t: "b",
                        k: ["Product & Design"],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: ["UI/UX Design"],
                          },
                          {
                            t: "li",
                            k: ["Product Design"],
                          },
                          {
                            t: "li",
                            k: ["Graphic Design"],
                          },
                          {
                            t: "li",
                            k: ["Web Design"],
                          },
                          {
                            t: "li",
                            k: ["Business Analysis"],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-spc",
                    k: [
                      {
                        t: "b",
                        k: ["Marketing & Content"],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: ["Digital Marketing"],
                          },
                          {
                            t: "li",
                            k: ["Social Media Management"],
                          },
                          {
                            t: "li",
                            k: ["Content Writing"],
                          },
                          {
                            t: "li",
                            k: ["SEO"],
                          },
                          {
                            t: "li",
                            k: ["Growth Marketing"],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "ff-spc",
                    k: [
                      {
                        t: "b",
                        k: ["Business & Operations"],
                      },
                      {
                        t: "ul",
                        k: [
                          {
                            t: "li",
                            k: ["Virtual Assistance"],
                          },
                          {
                            t: "li",
                            k: ["Project Management"],
                          },
                          {
                            t: "li",
                            k: ["Business Development"],
                          },
                          {
                            t: "li",
                            k: ["Customer Support"],
                          },
                          {
                            t: "li",
                            k: ["Operations"],
                          },
                        ],
                      },
                    ],
                  },
                ],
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
                    href: "#find-work",
                    k: ["Browse All Opportunities"],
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
        c: "sec tight",
        a: { style: "padding-top:0" },
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fl-cta dk ff-final",
                k: [
                  {
                    t: "span",
                    k: ["READY TO FIND YOUR NEXT PROJECT?"],
                  },
                  {
                    t: "h3",
                    k: ["Put your skills to work"],
                  },
                  {
                    t: "p",
                    k: [
                      "Whether you’re an experienced freelancer or just starting to take on independent projects, Cavaliers OS gives you a place to present your work, explore opportunities and connect with potential clients.",
                    ],
                  },
                  {
                    t: "p",
                    k: [
                      "Create your profile and start looking for projects that fit what you do best.",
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
                        href: "#find-work",
                        k: ["Find Freelance Work"],
                      },
                      {
                        t: "Button",
                        variant: "ghost",
                        arrow: true,
                        href: "/join-as-talent",
                        k: ["Create My Profile"],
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
      title: "Frequently asked questions",
      lead: ["Everything you need to know about freelancing on Cavaliers OS."],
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
            q: "What is Cavaliers OS Freelance Marketplace?",
            a: [
              "It’s a place where independent professionals can create profiles, showcase their work and discover freelance projects and contract opportunities.",
            ],
          },
          {
            q: "How do I find freelance projects?",
            a: [
              "Create your professional profile and browse the available opportunities. You can search by keyword and use the available filters to narrow down the results.",
            ],
          },
          {
            q: "Do I need previous freelance experience?",
            a: [
              "You should present your relevant skills, experience and work samples. Your profile can include professional experience and projects that demonstrate what you can do.",
            ],
          },
          {
            q: "Can I showcase my previous work?",
            a: [
              "Yes. You can use your profile to present your portfolio, previous projects, skills and professional experience.",
            ],
          },
          {
            q: "How do I apply for a project?",
            a: [
              "Open a project that interests you, review its requirements and submit a proposal explaining your experience and how you can contribute.",
            ],
          },
          {
            q: "Can I manage my proposals and contracts?",
            a: [
              "Your Cavaliers OS workspace includes access to proposals and contracts, helping you keep track of your freelance activity.",
            ],
          },
          {
            q: "Can I get help with writing proposals?",
            a: [
              "Cavaliers OS includes freelancer AI career support tools designed to help with proposal writing and review, profile improvement, pricing and project scope.",
            ],
          },
          {
            q: "How do I manage client communication?",
            a: [
              "Use the Messages section to access your client conversations and follow up on project discussions.",
            ],
          },
          {
            q: "Are there opportunities for different skill areas?",
            a: [
              "The marketplace is designed to support different professional specialisations, including technology, AI, data, design, marketing and business operations. Available projects depend on current listings.",
            ],
          },
          {
            q: "Is Cavaliers OS only for experienced freelancers?",
            a: [
              "No. Professionals at different stages can create a profile and explore relevant opportunities. Make sure your profile accurately represents your skills and experience.",
            ],
          },
        ],
      },
    },
  ],
};
