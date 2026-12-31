import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "ai-pricing",
  template: "ai-agent",
  title: "AI Career Agents Pricing",
  description:
    "AI career agents pricing: start free, choose a single category from $9/month or get all six with the Complete AI Career Suite for $29/month.",
  blocks: [
    {
      type: "hero",
      variant: "split",
      statCards: true,
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "AI Career Agents",
          href: "/ai-agents",
        },
        {
          label: "Pricing",
        },
      ],
      title: "Simple pricing for every stage of your **career**",
      lead: "Start free, choose the AI tools you need or get a plan built around your career goals.",
      actions: [
        {
          label: "Explore Plans",
          href: "#products",
          variant: "yellow",
        },
        {
          label: "See the Complete Suite",
          href: "#suite",
          variant: "outline",
        },
      ],
      stats: [
        {
          value: "$0",
          label: "to start",
        },
        {
          value: "$9",
          label: "per category / month",
        },
        {
          value: "$29",
          label: "for all six",
        },
        {
          value: "90",
          label: "AI career tools",
        },
      ],
    },
    {
      type: "aiPicker",
      tone: "white",
      spaced: true,
      title: "Get the right AI tools for what you want to achieve",
      lead: ["Choose a product to see its features and plans."],
      picks: [
        {
          id: "resume",
          num: "01",
          icon: "i24cfea",
          title: "Résumé & job application AI",
          text: "Build stronger résumés, prepare applications and improve your chances of getting noticed.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [
                { label: "See all Résumé & job application AI features →", href: "/ai-resume" },
              ],
            },
            tone: "white",
            eyebrow: "RÉSUMÉ & JOB APPLICATION AI",
            title: "Better applications start with a better résumé",
            lead: [
              "Create professional résumés, improve job applications and prepare documents tailored to the roles you want.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For trying the résumé builder.",
                features: [
                  {
                    text: "1 free résumé creation",
                  },
                  {
                    text: "Professional résumé templates",
                  },
                  {
                    text: "Basic résumé editing",
                  },
                  {
                    text: "PDF résumé download",
                  },
                  {
                    text: "Save your résumé",
                  },
                  {
                    text: "Preview other available AI tools",
                  },
                ],
                cta: {
                  label: "Build My Free Résumé",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For professionals actively applying for jobs.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI Résumé Builder",
                  },
                  {
                    text: "AI Résumé Review",
                  },
                  {
                    text: "ATS Résumé Checker",
                  },
                  {
                    text: "Résumé Keyword Optimisation",
                  },
                  {
                    text: "Job Description Matching",
                  },
                  {
                    text: "Job-Specific Résumé Tailoring",
                  },
                  {
                    text: "AI Cover Letter Generator",
                  },
                  {
                    text: "Cover Letter Optimisation",
                    extra: true,
                  },
                  {
                    text: "Achievement & Experience Rewriter",
                    extra: true,
                  },
                  {
                    text: "Professional Summary Generator",
                    extra: true,
                  },
                  {
                    text: "Skills Section Optimiser",
                    extra: true,
                  },
                  {
                    text: "Job Application Email Writer",
                    extra: true,
                  },
                  {
                    text: "Application Question Assistant",
                    extra: true,
                  },
                  {
                    text: "Recruiter Follow-Up Writer",
                    extra: true,
                  },
                  {
                    text: "Résumé Quality Feedback",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                footnote: "Also includes saved documents, available templates and PDF exports.",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "Résumé & job application AI",
                    title: "Get Résumé & job application AI Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For professionals who need more extensive application support.",
                features: [
                  {
                    text: "Higher or tailored usage limits",
                  },
                  {
                    text: "Access to every Résumé & Job Application AI feature",
                  },
                  {
                    text: "Multiple résumé versions",
                  },
                  {
                    text: "Advanced application support",
                  },
                  {
                    text: "Extended document storage",
                  },
                  {
                    text: "Optional human résumé review",
                  },
                  {
                    text: "Optional personalised career support",
                  },
                  {
                    text: "Custom usage arrangements",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "Résumé & job application AI" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
        {
          id: "linkedin",
          num: "02",
          icon: "i19e80c",
          title: "LinkedIn & branding AI",
          text: "Improve your LinkedIn presence, professional positioning and personal brand.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [{ label: "See all LinkedIn & branding AI features →", href: "/ai-linkedin" }],
            },
            tone: "white",
            eyebrow: "LINKEDIN & BRANDING AI",
            title: "Make a stronger impression before the first conversation",
            lead: [
              "Improve your LinkedIn profile, communicate your expertise and build a professional presence that reflects your experience.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For getting your profile ready.",
                features: [
                  {
                    text: "Account registration",
                  },
                  {
                    text: "Basic professional branding resources",
                  },
                  {
                    text: "LinkedIn profile readiness checklist",
                  },
                  {
                    text: "One free résumé build through the universal starter offer",
                  },
                  {
                    text: "Preview available branding tools",
                  },
                ],
                cta: {
                  label: "Start Free",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For building a stronger professional presence.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI LinkedIn Profile Review",
                  },
                  {
                    text: "LinkedIn Headline Generator",
                  },
                  {
                    text: "LinkedIn About Section Writer",
                  },
                  {
                    text: "Experience Description Optimiser",
                  },
                  {
                    text: "Skills & Keyword Optimisation",
                  },
                  {
                    text: "LinkedIn SEO Assistant",
                  },
                  {
                    text: "Personal Brand Positioning Agent",
                  },
                  {
                    text: "Professional Bio Generator",
                    extra: true,
                  },
                  {
                    text: "Featured Section Recommendations",
                    extra: true,
                  },
                  {
                    text: "LinkedIn Content Idea Generator",
                    extra: true,
                  },
                  {
                    text: "LinkedIn Post Writer",
                    extra: true,
                  },
                  {
                    text: "LinkedIn Content Calendar Planner",
                    extra: true,
                  },
                  {
                    text: "Networking Message Writer",
                    extra: true,
                  },
                  {
                    text: "Recruiter Outreach Message Writer",
                    extra: true,
                  },
                  {
                    text: "LinkedIn Profile Improvement Recommendations",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "LinkedIn & branding AI",
                    title: "Get LinkedIn & branding AI Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For ongoing brand building with expert support.",
                features: [
                  {
                    text: "Higher or tailored usage limits",
                  },
                  {
                    text: "Full LinkedIn & Branding AI access",
                  },
                  {
                    text: "Advanced personal brand planning",
                  },
                  {
                    text: "Extended content generation",
                  },
                  {
                    text: "Ongoing profile improvement support",
                  },
                  {
                    text: "Optional human LinkedIn profile review",
                  },
                  {
                    text: "Optional personal branding consultation",
                  },
                  {
                    text: "Custom usage arrangements",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "LinkedIn & branding AI" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
        {
          id: "portfolio",
          num: "03",
          icon: "i7ad64d",
          title: "Portfolio & career development AI",
          text: "Build a stronger professional portfolio and plan your next career move.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [
                {
                  label: "See all Portfolio & career development AI features →",
                  href: "/ai-portfolio",
                },
              ],
            },
            tone: "white",
            eyebrow: "PORTFOLIO & CAREER DEVELOPMENT AI",
            title: "Give employers more than a list of skills",
            lead: [
              "Present your experience, projects and achievements with a portfolio that demonstrates what you can do.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For planning your first portfolio.",
                features: [
                  {
                    text: "Portfolio readiness checklist",
                  },
                  {
                    text: "Basic portfolio planning resources",
                  },
                  {
                    text: "Access to account setup",
                  },
                  {
                    text: "One free résumé build through the universal starter offer",
                  },
                  {
                    text: "Preview portfolio AI tools",
                  },
                ],
                cta: {
                  label: "Start Free",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For showing real proof of your work.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI Portfolio Builder",
                  },
                  {
                    text: "Portfolio Structure Planner",
                  },
                  {
                    text: "AI Portfolio Review",
                  },
                  {
                    text: "Project Description Generator",
                  },
                  {
                    text: "Case Study Writer",
                  },
                  {
                    text: "Project Documentation Assistant",
                  },
                  {
                    text: "GitHub Profile Review",
                  },
                  {
                    text: "GitHub README Generator",
                    extra: true,
                  },
                  {
                    text: "Technical Portfolio Optimiser",
                    extra: true,
                  },
                  {
                    text: "Project Achievement Writer",
                    extra: true,
                  },
                  {
                    text: "Proof-of-Work Presentation Assistant",
                    extra: true,
                  },
                  {
                    text: "Portfolio Gap Analysis",
                    extra: true,
                  },
                  {
                    text: "Career Development Roadmap",
                    extra: true,
                  },
                  {
                    text: "Skills Development Planner",
                    extra: true,
                  },
                  {
                    text: "Portfolio Improvement Recommendations",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "Portfolio & career development AI",
                    title: "Get Portfolio & career development AI Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For in-depth portfolio and project support.",
                features: [
                  {
                    text: "Higher or tailored usage limits",
                  },
                  {
                    text: "Full Portfolio & Career Development AI access",
                  },
                  {
                    text: "Advanced portfolio development support",
                  },
                  {
                    text: "Multiple portfolio and project reviews",
                  },
                  {
                    text: "Extended case study creation",
                  },
                  {
                    text: "Optional human portfolio review",
                  },
                  {
                    text: "Optional technical portfolio mentorship",
                  },
                  {
                    text: "Personalised development support",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "Portfolio & career development AI" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
        {
          id: "interview",
          num: "04",
          icon: "i953445",
          title: "AI interview support",
          text: "Practise interviews, improve your answers and prepare for hiring assessments.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [{ label: "See all AI interview support features →", href: "/ai-interview" }],
            },
            tone: "white",
            eyebrow: "AI INTERVIEW SUPPORT",
            title: "Prepare for interviews with more confidence",
            lead: [
              "Practise realistic interview questions, receive feedback and improve how you present your experience.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For starting your preparation.",
                features: [
                  {
                    text: "Interview preparation checklist",
                  },
                  {
                    text: "Sample interview questions",
                  },
                  {
                    text: "Basic interview readiness resources",
                  },
                  {
                    text: "One free résumé build through the universal starter offer",
                  },
                  {
                    text: "Preview interview practice tools",
                  },
                ],
                cta: {
                  label: "Start Free",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For regular, realistic interview practice.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI Text Mock Interview",
                  },
                  {
                    text: "AI Voice Mock Interview",
                  },
                  {
                    text: "Behavioural Interview Practice",
                  },
                  {
                    text: "Technical Interview Practice",
                  },
                  {
                    text: "Role-Specific Interview Simulation",
                  },
                  {
                    text: "HR Screening Interview Practice",
                  },
                  {
                    text: "Competency-Based Interview Practice",
                  },
                  {
                    text: "STAR Answer Builder",
                    extra: true,
                  },
                  {
                    text: "Interview Answer Review",
                    extra: true,
                  },
                  {
                    text: "Communication Feedback",
                    extra: true,
                  },
                  {
                    text: "Interview Performance Assessment",
                    extra: true,
                  },
                  {
                    text: "Interview Question Generator",
                    extra: true,
                  },
                  {
                    text: "Interview Preparation Planner",
                    extra: true,
                  },
                  {
                    text: "Salary Negotiation Practice",
                    extra: true,
                  },
                  {
                    text: "Interview Follow-Up Email Writer",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "AI interview support",
                    title: "Get AI interview support Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For high-stakes interviews and extended practice.",
                features: [
                  {
                    text: "Higher interview practice limits",
                  },
                  {
                    text: "Full AI Interview Support access",
                  },
                  {
                    text: "Extended voice interview sessions",
                  },
                  {
                    text: "Advanced role-specific simulations",
                  },
                  {
                    text: "Detailed interview performance reports",
                  },
                  {
                    text: "Optional human mock interviews",
                  },
                  {
                    text: "Optional specialist interview coaching",
                  },
                  {
                    text: "Custom preparation packages",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "AI interview support" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
        {
          id: "freelancer",
          num: "05",
          icon: "ia1aaca",
          title: "Freelancer AI agents",
          text: "Build freelance profiles, write proposals and manage client opportunities.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [{ label: "See all Freelancer AI agents features →", href: "/ai-freelancer" }],
            },
            tone: "white",
            eyebrow: "FREELANCER AI AGENTS",
            title: "Spend less time preparing proposals and more time winning work",
            lead: [
              "Build stronger freelance profiles, prepare client proposals and manage the business side of independent work.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For getting started as a freelancer.",
                features: [
                  {
                    text: "Freelance readiness checklist",
                  },
                  {
                    text: "Basic freelancer profile resources",
                  },
                  {
                    text: "Proposal writing guide",
                  },
                  {
                    text: "One free résumé build through the universal starter offer",
                  },
                  {
                    text: "Preview freelancer AI tools",
                  },
                ],
                cta: {
                  label: "Start Free",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For freelancers pitching and managing clients.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI Freelancer Profile Builder",
                  },
                  {
                    text: "Freelancer Profile Review",
                  },
                  {
                    text: "Freelance Portfolio Optimiser",
                  },
                  {
                    text: "Client Proposal Generator",
                  },
                  {
                    text: "Proposal Review & Optimisation",
                  },
                  {
                    text: "Project Brief Analysis",
                  },
                  {
                    text: "Client Requirement Analysis",
                  },
                  {
                    text: "Freelance Pricing Assistant",
                    extra: true,
                  },
                  {
                    text: "Rate & Quote Calculator",
                    extra: true,
                  },
                  {
                    text: "Scope of Work Generator",
                    extra: true,
                  },
                  {
                    text: "Client Outreach Message Writer",
                    extra: true,
                  },
                  {
                    text: "Client Follow-Up Assistant",
                    extra: true,
                  },
                  {
                    text: "Project Milestone Planner",
                    extra: true,
                  },
                  {
                    text: "Freelance Contract Drafting Assistant",
                    extra: true,
                  },
                  {
                    text: "Client Communication Assistant",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "Freelancer AI agents",
                    title: "Get Freelancer AI agents Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For busy freelancers and small teams.",
                features: [
                  {
                    text: "Higher or tailored usage limits",
                  },
                  {
                    text: "Full Freelancer AI Agents access",
                  },
                  {
                    text: "Advanced proposal preparation",
                  },
                  {
                    text: "Extended client communication support",
                  },
                  {
                    text: "Project documentation assistance",
                  },
                  {
                    text: "Optional human proposal review",
                  },
                  {
                    text: "Optional freelance business coaching",
                  },
                  {
                    text: "Custom packages for independent professionals and teams",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "Freelancer AI agents" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
        {
          id: "planning",
          num: "06",
          icon: "i7595b6",
          title: "Career readiness & planning AI",
          text: "Understand your career readiness, identify skill gaps and plan your professional development.",
          note: "Free · Pro $9/mo · Custom",
          plans: {
            type: "aiPlans",
            footer: {
              links: [
                {
                  label: "See all Career readiness & planning AI features →",
                  href: "/ai-career-planning",
                },
              ],
            },
            tone: "white",
            eyebrow: "CAREER READINESS & PLANNING AI",
            title: "Make better career decisions with a clearer plan",
            lead: [
              "Understand your strengths, identify what you need to improve and plan your next career move.",
            ],
            plans: [
              {
                name: "Free",
                price: {
                  monthly: "$0",
                  note: "forever",
                },
                desc: "For a first look at your readiness.",
                features: [
                  {
                    text: "Basic career readiness checklist",
                  },
                  {
                    text: "Career planning resources",
                  },
                  {
                    text: "Personal account setup",
                  },
                  {
                    text: "One free résumé build through the universal starter offer",
                  },
                  {
                    text: "Preview career planning tools",
                  },
                ],
                cta: {
                  label: "Start Free",
                  href: "/get-started",
                  variant: "outline",
                },
              },
              {
                name: "Pro",
                price: {
                  monthly: "$9",
                  note: "/month",
                  yearly: "$7.20",
                },
                billed: {
                  monthly: "Billed monthly",
                  yearly: "Billed $86.40 yearly",
                },
                desc: "For building and following a personal roadmap.",
                uses: "5 uses per feature, every month:",
                features: [
                  {
                    text: "AI Career Readiness Assessment",
                  },
                  {
                    text: "Career Path Recommendation Agent",
                  },
                  {
                    text: "Career Skills Gap Analysis",
                  },
                  {
                    text: "Career Transition Planner",
                  },
                  {
                    text: "Personalised Career Roadmap",
                  },
                  {
                    text: "Professional Strengths Assessment",
                  },
                  {
                    text: "Job Role Suitability Analysis",
                  },
                  {
                    text: "Career Goal Planner",
                    extra: true,
                  },
                  {
                    text: "Skills Development Roadmap",
                    extra: true,
                  },
                  {
                    text: "Learning Recommendation Agent",
                    extra: true,
                  },
                  {
                    text: "Career Progress Review",
                    extra: true,
                  },
                  {
                    text: "Career Milestone Planner",
                    extra: true,
                  },
                  {
                    text: "Job Market Readiness Assessment",
                    extra: true,
                  },
                  {
                    text: "Professional Development Planner",
                    extra: true,
                  },
                  {
                    text: "Career Accountability Planner",
                    extra: true,
                  },
                ],
                showAll: "Show all 15 tools",
                cta: {
                  label: "Get Pro",
                  request: {
                    kind: "pro",
                    name: "Career readiness & planning AI",
                    title: "Get Career readiness & planning AI Pro",
                    text: "5 uses of every tool in this category, every month.",
                    monthly: "$9",
                    yearly: "$86.40",
                  },
                  href: "/get-started",
                  variant: "yellow",
                },
                popular: true,
                tag: "Most popular",
              },
              {
                name: "Premium / Custom",
                price: {
                  monthly: "Custom",
                  note: "tailored to you",
                },
                desc: "For a personalised strategy with expert support.",
                features: [
                  {
                    text: "Higher or tailored usage limits",
                  },
                  {
                    text: "Full Career Readiness & Planning AI access",
                  },
                  {
                    text: "Advanced career assessment",
                  },
                  {
                    text: "Extended career planning support",
                  },
                  {
                    text: "Personalised career strategy",
                  },
                  {
                    text: "Optional human career consultation",
                  },
                  {
                    text: "Optional dedicated career manager",
                  },
                  {
                    text: "Custom development and accountability arrangements",
                  },
                ],
                cta: {
                  label: "Build My Plan",
                  request: { kind: "custom", name: "Career readiness & planning AI" },
                  href: null,
                  variant: "outline",
                },
              },
            ],
          },
        },
      ],
      id: "products",
    },
    {
      type: "aiPlans",
      tone: "cream",
      eyebrow: "COMPLETE AI CAREER SUITE",
      title: "Want everything?",
      lead: [
        "Get all six AI categories and 90 career tools in one subscription, instead of paying for each one separately.",
      ],
      plans: [
        {
          name: "Free",
          price: {
            monthly: "$0",
            note: "forever",
          },
          desc: "For trying Cavaliers OS AI.",
          features: [
            {
              text: "One free résumé build",
            },
            {
              text: "Basic career resources",
            },
            {
              text: "PDF résumé export",
            },
          ],
          cta: {
            label: "Start Free",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          name: "Complete Suite",
          price: {
            monthly: "$29",
            note: "/month",
            yearly: "$23.20",
          },
          billed: {
            monthly: "Billed monthly",
            yearly: "Billed $278.40 yearly",
          },
          desc: "Every AI category under one subscription.",
          features: [
            {
              text: "All 6 AI categories",
            },
            {
              text: "5 uses per feature, every month",
            },
            {
              text: "All 90 AI career tools",
            },
            {
              text: "One subscription",
            },
          ],
          cta: {
            label: "Get Complete",
            request: {
              kind: "pro",
              name: "Complete AI Career Suite",
              title: "Get the Complete Suite",
              text: "5 uses of every AI career tool across all six categories, every month.",
              monthly: "$29",
              yearly: "$278.40",
            },
            href: "/get-started",
            variant: "yellow",
          },
          popular: true,
          tag: "Best value",
        },
        {
          name: "Custom",
          price: {
            monthly: "Let’s talk",
            note: "tailored pricing",
          },
          desc: "For heavy users, teams and organisations.",
          features: [
            {
              text: "Tailored pricing",
            },
            {
              text: "All 6 categories",
            },
            {
              text: "Higher usage limits",
            },
            {
              text: "Human coaching options",
            },
            {
              text: "Teams & organisations",
            },
          ],
          cta: {
            label: "Contact Sales",
            request: { kind: "custom", name: "Complete AI Career Suite" },
            href: null,
            variant: "outline",
          },
        },
      ],
      id: "suite",
    },
    {
      type: "aiTabs",
      footer: {
        note: "Pro and Complete Suite: 5 uses of each listed tool per monthly billing cycle. Premium / Custom usage is agreed separately.",
      },
      tone: "cream",
      title: "Full features included in the Complete Suite",
      lead: ["Select a category to see its tools."],
      tabs: [
        {
          id: "resume",
          label: "Résumé & job application AI",
          title: "Résumé & job application AI",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Résumé Builder",
            },
            {
              icon: "i2f6721",
              label: "AI Résumé Review",
            },
            {
              icon: "i2f6721",
              label: "ATS Résumé Checker",
            },
            {
              icon: "i2f6721",
              label: "Résumé Keyword Optimisation",
            },
            {
              icon: "i2f6721",
              label: "Job Description Matching",
            },
            {
              icon: "i2f6721",
              label: "Job-Specific Résumé Tailoring",
            },
            {
              icon: "i2f6721",
              label: "AI Cover Letter Generator",
            },
            {
              icon: "i2f6721",
              label: "Cover Letter Optimisation",
            },
            {
              icon: "i2f6721",
              label: "Achievement & Experience Rewriter",
            },
            {
              icon: "i2f6721",
              label: "Professional Summary Generator",
            },
            {
              icon: "i2f6721",
              label: "Skills Section Optimiser",
            },
            {
              icon: "i2f6721",
              label: "Job Application Email Writer",
            },
            {
              icon: "i2f6721",
              label: "Application Question Assistant",
            },
            {
              icon: "i2f6721",
              label: "Recruiter Follow-Up Writer",
            },
            {
              icon: "i2f6721",
              label: "Résumé Quality Feedback",
            },
          ],
        },
        {
          id: "linkedin",
          label: "LinkedIn & branding AI",
          title: "LinkedIn & branding AI",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI LinkedIn Profile Review",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn Headline Generator",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn About Section Writer",
            },
            {
              icon: "i2f6721",
              label: "Experience Description Optimiser",
            },
            {
              icon: "i2f6721",
              label: "Skills & Keyword Optimisation",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn SEO Assistant",
            },
            {
              icon: "i2f6721",
              label: "Personal Brand Positioning Agent",
            },
            {
              icon: "i2f6721",
              label: "Professional Bio Generator",
            },
            {
              icon: "i2f6721",
              label: "Featured Section Recommendations",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn Content Idea Generator",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn Post Writer",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn Content Calendar Planner",
            },
            {
              icon: "i2f6721",
              label: "Networking Message Writer",
            },
            {
              icon: "i2f6721",
              label: "Recruiter Outreach Message Writer",
            },
            {
              icon: "i2f6721",
              label: "LinkedIn Profile Improvement Recommendations",
            },
          ],
        },
        {
          id: "portfolio",
          label: "Portfolio & career development AI",
          title: "Portfolio & career development AI",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Portfolio Builder",
            },
            {
              icon: "i2f6721",
              label: "Portfolio Structure Planner",
            },
            {
              icon: "i2f6721",
              label: "AI Portfolio Review",
            },
            {
              icon: "i2f6721",
              label: "Project Description Generator",
            },
            {
              icon: "i2f6721",
              label: "Case Study Writer",
            },
            {
              icon: "i2f6721",
              label: "Project Documentation Assistant",
            },
            {
              icon: "i2f6721",
              label: "GitHub Profile Review",
            },
            {
              icon: "i2f6721",
              label: "GitHub README Generator",
            },
            {
              icon: "i2f6721",
              label: "Technical Portfolio Optimiser",
            },
            {
              icon: "i2f6721",
              label: "Project Achievement Writer",
            },
            {
              icon: "i2f6721",
              label: "Proof-of-Work Presentation Assistant",
            },
            {
              icon: "i2f6721",
              label: "Portfolio Gap Analysis",
            },
            {
              icon: "i2f6721",
              label: "Career Development Roadmap",
            },
            {
              icon: "i2f6721",
              label: "Skills Development Planner",
            },
            {
              icon: "i2f6721",
              label: "Portfolio Improvement Recommendations",
            },
          ],
        },
        {
          id: "interview",
          label: "AI interview support",
          title: "AI interview support",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Text Mock Interview",
            },
            {
              icon: "i2f6721",
              label: "AI Voice Mock Interview",
            },
            {
              icon: "i2f6721",
              label: "Behavioural Interview Practice",
            },
            {
              icon: "i2f6721",
              label: "Technical Interview Practice",
            },
            {
              icon: "i2f6721",
              label: "Role-Specific Interview Simulation",
            },
            {
              icon: "i2f6721",
              label: "HR Screening Interview Practice",
            },
            {
              icon: "i2f6721",
              label: "Competency-Based Interview Practice",
            },
            {
              icon: "i2f6721",
              label: "STAR Answer Builder",
            },
            {
              icon: "i2f6721",
              label: "Interview Answer Review",
            },
            {
              icon: "i2f6721",
              label: "Communication Feedback",
            },
            {
              icon: "i2f6721",
              label: "Interview Performance Assessment",
            },
            {
              icon: "i2f6721",
              label: "Interview Question Generator",
            },
            {
              icon: "i2f6721",
              label: "Interview Preparation Planner",
            },
            {
              icon: "i2f6721",
              label: "Salary Negotiation Practice",
            },
            {
              icon: "i2f6721",
              label: "Interview Follow-Up Email Writer",
            },
          ],
        },
        {
          id: "freelancer",
          label: "Freelancer AI agents",
          title: "Freelancer AI agents",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Freelancer Profile Builder",
            },
            {
              icon: "i2f6721",
              label: "Freelancer Profile Review",
            },
            {
              icon: "i2f6721",
              label: "Freelance Portfolio Optimiser",
            },
            {
              icon: "i2f6721",
              label: "Client Proposal Generator",
            },
            {
              icon: "i2f6721",
              label: "Proposal Review & Optimisation",
            },
            {
              icon: "i2f6721",
              label: "Project Brief Analysis",
            },
            {
              icon: "i2f6721",
              label: "Client Requirement Analysis",
            },
            {
              icon: "i2f6721",
              label: "Freelance Pricing Assistant",
            },
            {
              icon: "i2f6721",
              label: "Rate & Quote Calculator",
            },
            {
              icon: "i2f6721",
              label: "Scope of Work Generator",
            },
            {
              icon: "i2f6721",
              label: "Client Outreach Message Writer",
            },
            {
              icon: "i2f6721",
              label: "Client Follow-Up Assistant",
            },
            {
              icon: "i2f6721",
              label: "Project Milestone Planner",
            },
            {
              icon: "i2f6721",
              label: "Freelance Contract Drafting Assistant",
            },
            {
              icon: "i2f6721",
              label: "Client Communication Assistant",
            },
          ],
        },
        {
          id: "planning",
          label: "Career readiness & planning AI",
          title: "Career readiness & planning AI",
          count: "15 tools",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Career Readiness Assessment",
            },
            {
              icon: "i2f6721",
              label: "Career Path Recommendation Agent",
            },
            {
              icon: "i2f6721",
              label: "Career Skills Gap Analysis",
            },
            {
              icon: "i2f6721",
              label: "Career Transition Planner",
            },
            {
              icon: "i2f6721",
              label: "Personalised Career Roadmap",
            },
            {
              icon: "i2f6721",
              label: "Professional Strengths Assessment",
            },
            {
              icon: "i2f6721",
              label: "Job Role Suitability Analysis",
            },
            {
              icon: "i2f6721",
              label: "Career Goal Planner",
            },
            {
              icon: "i2f6721",
              label: "Skills Development Roadmap",
            },
            {
              icon: "i2f6721",
              label: "Learning Recommendation Agent",
            },
            {
              icon: "i2f6721",
              label: "Career Progress Review",
            },
            {
              icon: "i2f6721",
              label: "Career Milestone Planner",
            },
            {
              icon: "i2f6721",
              label: "Job Market Readiness Assessment",
            },
            {
              icon: "i2f6721",
              label: "Professional Development Planner",
            },
            {
              icon: "i2f6721",
              label: "Career Accountability Planner",
            },
          ],
        },
      ],
    },
    {
      type: "table",
      compact: true,
      title: "Pay monthly, or save 20% yearly",
      lead: [
        "Yearly plans keep the same monthly allowances. Your uses reset each month rather than arriving all at once.",
      ],
      tone: "white",
      head: ["Plan", "Monthly", "Yearly (20% off)", "Yearly, per month"],
      rows: [
        ["Free", "$0", "$0", "—"],
        ["Single category Pro", "$9", "$86.40", "$7.20"],
        ["Complete AI Career Suite", "$29", "$278.40", "$23.20"],
        ["Premium / Custom", "Custom", "Custom", "—"],
      ],
    },
    {
      type: "allowances",
      tone: "cream",
      title: "How your plan works",
      lead: ["Clear allowances, so you always know what you can use."],
      items: [
        {
          num: "01",
          title: "Free",
          text: "One lifetime résumé build per eligible account. It doesn’t reset each month or when you switch categories.",
        },
        {
          num: "02",
          title: "Single category Pro",
          text: "Five uses of every tool in the category you choose, every month.",
        },
        {
          num: "03",
          title: "Complete Suite",
          text: "Five uses of every tool across all six categories, every month, under one subscription.",
        },
        {
          num: "04",
          title: "Premium / Custom",
          text: "Higher or tailored allowances, with optional human services such as résumé review, interview coaching, portfolio support and career management.",
        },
      ],
      note: "Voice interviews and other heavier AI features also have maximum session lengths and document limits. Optional human services are priced separately unless bundled.",
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about our AI career plans",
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
            q: "Is the free résumé builder really free?",
            a: [
              "Yes. New users get one free résumé creation, subject to our published fair-use terms.",
            ],
          },
          {
            q: "Can I use my free résumé credit more than once?",
            a: [
              "No. The free résumé creation is a one-time benefit per eligible account. It doesn’t reset each month or when you switch categories.",
            ],
          },
          {
            q: "What does five uses per feature mean?",
            a: [
              "Each Pro subscriber gets five uses of every tool in their chosen category, every month. Complete Suite subscribers get the same across all six categories.",
            ],
          },
          {
            q: "Can I subscribe to more than one category?",
            a: [
              "Yes. Each category has its own subscription, so you can add the ones you need. If you want three or more, the Complete Suite is usually better value.",
            ],
          },
          {
            q: "What is the Complete AI Career Suite?",
            a: [
              "One subscription that covers all six categories and all 90 AI career tools for $29 a month, instead of paying for each category separately.",
            ],
          },
          {
            q: "Do unused uses roll over?",
            a: [
              "No. Monthly allowances reset at the start of each billing cycle, and unused uses don’t carry over.",
            ],
          },
          {
            q: "What happens when I reach my usage limit?",
            a: [
              "You can wait for your next billing cycle, or ask to move to a plan with higher limits.",
            ],
          },
          {
            q: "How does yearly billing work?",
            a: [
              "You pay for the year up front and save 20%: $86.40 a year for a single category or $278.40 for the Complete Suite. Your uses still reset monthly.",
            ],
          },
          {
            q: "Are there limits on voice interviews?",
            a: [
              "Yes. Voice interviews and other heavier AI features have maximum session lengths and document-processing limits as well as usage counts.",
            ],
          },
          {
            q: "Does Premium include human coaching?",
            a: [
              "Human coaching and specialist reviews are available as optional services. We confirm availability and pricing with you when we build your plan.",
            ],
          },
          {
            q: "Can organisations buy AI career tools for students or employees?",
            a: [
              "Yes. We build custom packages for academies, employers, career centres and other organisations.",
            ],
          },
          {
            q: "Can I change or cancel my plan?",
            a: [
              "Yes. You can move between categories, upgrade to the Complete Suite or get in touch about a custom plan from your account.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Your next career move deserves better tools",
      lead: ["Start with a free résumé, or choose the AI support that fits your goals."],
      actions: [
        {
          label: "Start Free",
          href: "/get-started",
          variant: "yellow",
        },
        {
          label: "Explore All AI Career Agents",
          href: "/ai-agents",
          variant: "ghost",
        },
      ],
    },
  ],
};
