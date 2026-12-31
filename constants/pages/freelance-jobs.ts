import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "freelance-jobs",
  template: "marketing-landing",
  title: "Browse Freelance Jobs",
  description:
    "Find freelance projects that match your skills and interests. Filter by category, budget, experience level and project type, and save jobs for later.",
  blocks: [
    {
      type: "layout",
      node: {
        t: "section",
        c: "fw-head",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "crumb",
                k: [
                  {
                    t: "a",
                    a: {
                      href: "/",
                    },
                    k: ["Home"],
                  },
                  {
                    t: "span",
                    k: ["/"],
                  },
                  {
                    t: "a",
                    a: {
                      href: "/for-freelancers",
                    },
                    k: ["For Freelancers"],
                  },
                  {
                    t: "span",
                    k: ["/"],
                  },
                  {
                    t: "b",
                    k: ["Find Work"],
                  },
                ],
              },
              {
                t: "div",
                c: "fw-hr",
                k: [
                  {
                    t: "div",
                    k: [
                      {
                        t: "h1",
                        c: "h1",
                        k: [
                          "Find ",
                          {
                            t: "span",
                            c: "accent",
                            k: ["work"],
                          },
                        ],
                      },
                      {
                        t: "p",
                        c: "lead",
                        k: ["Discover opportunities that match your skills and interests."],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fw-hc",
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
                              "Hire talent",
                            ],
                          },
                          {
                            t: "a",
                            c: "on",
                            a: {
                              href: "/freelance-jobs",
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
                              "Find work",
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
        ],
      },
    },
    {
      type: "layout",
      node: {
        t: "section",
        c: "sec tight fw-unl",
        k: [
          {
            t: "div",
            c: "wrap",
            k: [
              {
                t: "div",
                c: "fw-card",
                k: [
                  {
                    t: "div",
                    c: "fw-ic",
                    k: [
                      {
                        t: "svg",
                        a: {
                          width: "26",
                          height: "26",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "#0B5224",
                          "stroke-width": "1.9",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                        },
                        svg: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fw-ct",
                    k: [
                      {
                        t: "h2",
                        k: ["Finish your profile to see better matches"],
                      },
                      {
                        t: "p",
                        k: [
                          "Add your skills, set your hourly rate and update your availability. The For You tab then shows the projects that fit you best.",
                        ],
                      },
                    ],
                  },
                  {
                    t: "div",
                    c: "fw-cb",
                    k: [
                      {
                        t: "Button",
                        variant: "green",
                        arrow: true,
                        href: "/login#signup",
                        k: ["Complete Your Profile"],
                      },
                      {
                        t: "Button",
                        variant: "outline",
                        arrow: true,
                        href: "#find-work",
                        k: ["Browse All Jobs"],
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
      type: "freelanceBoard",
      eyebrow: "OPEN PROJECTS",
      titleBefore: "Projects that fit your",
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
        c: "sec tight",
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
      title: "Questions about finding work",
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
