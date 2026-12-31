import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "hire-marketplace",
  template: "employer-solution",
  title: "Talent & Freelancer Marketplace",
  description:
    "Discover skilled professionals, freelancers and contractors across AI, technology, design and business functions.",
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
          label: "Talent Search & Recruitment",
          href: "/talent-search",
        },
        {
          label: "Talent & Freelancer Marketplace",
        },
      ],
      eyebrow: "HIRE · TALENT MARKETPLACE · FREELANCERS",
      title: "Hire freelancers and teams for the work in front of you",
      lead: "Discover skilled professionals, freelancers and contractors across AI, technology, design and business functions.",
      actions: [
        {
          label: "Find Talent",
          href: "/find-talent",
          variant: "green",
        },
        {
          label: "Join as Talent",
          href: "/join-as-talent",
          variant: "outline",
        },
      ],
      chips: [
        "AI Engineer",
        "Full-Stack Developer",
        "Data Analyst",
        "Product Designer",
        "Growth Marketer",
      ],
      image: "/assets/images/people/p5.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Top match",
          value: "Senior Full-Stack Dev",
          sub: "React · Node · TypeScript",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Shortlist",
          value: "4 of 6 reviewed",
          progress: 66,
        },
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "FINDING THE RIGHT PEOPLE SHOULDN'T BE HARD",
      titleWidth: 940,
      title: "Skills you can hire for",
      leadWidth: 760,
      lead: [
        "Finding reliable professionals takes time. Comparing experience, reviewing portfolios and identifying the right fit shouldn't slow your business down.",
        "Cavaliers OS brings skilled professionals and businesses into one talent marketplace.",
      ],
    },
    {
      type: "cards",
      backdrop: true,
      tone: "cream",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i893406",
          kicker: "01",
          title: "Self-service talent marketplace",
          sub: "Discover and hire talent directly",
          text: "Browse profiles, explore portfolios, shortlist professionals and discuss opportunities.",
          list: [
            "Search Talent Profiles",
            "Explore Skills & Experience",
            "Review Portfolios",
            "Shortlist Professionals",
            "Send Hiring Enquiries",
          ],
        },
        {
          icon: "i893406",
          kicker: "02",
          dark: true,
          title: "Assisted talent hiring",
          sub: "Tell us who you need and we’ll shortlist them",
          text: "Get recruitment support for candidate sourcing, screening, shortlisting and interviews.",
          list: [
            "Hiring Brief Review",
            "Candidate Sourcing",
            "Relevant Screening",
            "Candidate Shortlisting",
            "Interview Coordination",
          ],
        },
      ],
      eyebrow: "FLEXIBLE HIRING OPTIONS",
      titleWidth: 720,
      title: "Hire on your own or with our team’s help",
    },
    {
      type: "talentShowcase",
      tone: "white",
      align: "center",
      footnote:
        "Verification badges reflect completed checks only. Not every marketplace profile is vetted by default.",
      eyebrow: "MEET THE TALENT",
      titleWidth: 940,
      title: "Meet the people behind great work",
      leadWidth: 760,
      lead: ["Real professionals. Demonstrated skills. Portfolios you can explore."],
      actions: [
        {
          label: "Explore All Talent",
          href: "/find-talent",
          variant: "green",
        },
        {
          label: "Request a Specialist",
          href: "/talent-search",
          variant: "outline",
        },
      ],
      people: [
        {
          id: "t0",
          icon: "talent1",
          timezone: "WAT (UTC+1)",
          verifications: ["Identity", "Portfolio", "Skills"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
        {
          id: "t1",
          icon: "talent2",
          timezone: "EAT (UTC+3)",
          verifications: ["Identity", "Skills", "Reference"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
        {
          id: "t2",
          icon: "talent3",
          timezone: "GMT (UTC+0)",
          verifications: ["Identity", "Portfolio"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
        {
          id: "t3",
          icon: "talent4",
          timezone: "SAST (UTC+2)",
          verifications: ["Identity", "Practical work", "Skills"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
        {
          id: "t4",
          icon: "talent5",
          timezone: "CAT (UTC+2)",
          verifications: ["Portfolio"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
        {
          id: "t5",
          icon: "talent6",
          timezone: "EET (UTC+2)",
          verifications: ["Identity", "Reference"],
          links: ["Portfolio", "GitHub", "LinkedIn"],
        },
      ],
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "ic6f087",
          kicker: "01",
          chips: [
            "AI Engineers",
            "ML Engineers",
            "LLM Engineers",
            "Generative AI Engineers",
            "Agentic AI Engineers",
            "AI Researchers",
          ],
          title: "AI & machine learning",
          sub: "Build intelligent solutions",
        },
        {
          icon: "i149ad4",
          kicker: "02",
          chips: [
            "Data Analysts",
            "Data Scientists",
            "Data Engineers",
            "BI Specialists",
            "Analytics Engineers",
          ],
          title: "Data & analytics",
          sub: "Turn data into business value",
        },
        {
          icon: "i9a792d",
          kicker: "03",
          chips: [
            "Frontend Developers",
            "Backend Developers",
            "Full-Stack Developers",
            "Mobile Developers",
            "Software Engineers",
          ],
          title: "Software development",
          sub: "Bring digital products to life",
        },
        {
          icon: "ie80c45",
          kicker: "04",
          chips: [
            "DevOps Engineers",
            "Cloud Engineers",
            "Infrastructure Engineers",
            "Cybersecurity Specialists",
          ],
          title: "Cloud, DevOps & cybersecurity",
          sub: "Build reliable, secure systems",
        },
        {
          icon: "icfb6f0",
          kicker: "05",
          chips: [
            "Product Managers",
            "UI/UX Designers",
            "Product Designers",
            "UX Researchers",
            "Graphic Designers",
          ],
          title: "Product & design",
          sub: "Design products people love using",
        },
        {
          icon: "i5b37d4",
          kicker: "06",
          chips: [
            "Growth Marketers",
            "Digital Marketers",
            "SEO Specialists",
            "Sales Professionals",
            "Lead Generation Specialists",
          ],
          title: "Marketing, sales & growth",
          sub: "Bring more customers to your business",
        },
        {
          icon: "ie41bf0",
          kicker: "07",
          chips: [
            "Customer Support Representatives",
            "Customer Success Specialists",
            "Operations Coordinators",
            "Virtual Assistants",
          ],
          title: "Customer support & operations",
          sub: "Keep your business running smoothly",
        },
        {
          icon: "ibb9987",
          kicker: "08",
          chips: [
            "Accountants",
            "Bookkeepers",
            "Financial Analysts",
            "Project Managers",
            "Business Analysts",
          ],
          title: "Finance & business services",
          sub: "Get specialist business support",
        },
      ],
      eyebrow: "THE SKILLS BEHIND GREAT WORK",
      titleWidth: 720,
      title: "From AI engineers to business professionals",
      lead: ["Find specialists for products, projects, operations and business growth."],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Tell us what you need",
          text: "Share the role, required skills, project scope and budget.",
        },
        {
          num: "02",
          title: "Discover the right professionals",
          text: "Browse marketplace profiles or request assisted talent sourcing.",
        },
        {
          num: "03",
          title: "Review & select",
          text: "Explore portfolios, assess relevant experience and meet suitable professionals.",
        },
        {
          num: "04",
          title: "Agree on the engagement",
          text: "Confirm deliverables, responsibilities, timelines and payment terms.",
        },
        {
          num: "05",
          title: "Start working",
          text: "Onboard your selected professional and begin your project.",
        },
      ],
      eyebrow: "FROM BRIEF TO YOUR FIRST DELIVERABLE",
      titleWidth: 720,
      title: "Start with one project or a full team",
      id: "how",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "iedfb2b",
          title: "Professional profiles",
          text: "Explore skills, experience and professional backgrounds.",
        },
        {
          icon: "i7ad64d",
          title: "Portfolios & projects",
          text: "Review practical work, previous projects and achievements.",
        },
        {
          icon: "i99789d",
          title: "Skills-based search",
          text: "Discover professionals by role, skills and specialisation.",
        },
        {
          icon: "idfb441",
          title: "Talent shortlisting",
          text: "Save and organise profiles you'd like to consider.",
        },
        {
          icon: "ide41bc",
          title: "Hiring enquiries",
          text: "Contact professionals about opportunities and project requirements.",
        },
        {
          icon: "i496252",
          title: "Recruitment support",
          text: "Request sourcing, screening and shortlisting assistance.",
        },
      ],
      eyebrow: "MARKETPLACE FEATURES",
      titleWidth: 720,
      title: "Find the right fit with more confidence",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          icon: "i7ad64d",
          title: "Freelance projects",
          text: "Hire independent professionals for defined tasks and deliverables.",
          span: 4,
        },
        {
          icon: "i24cfea",
          title: "Contract talent",
          text: "Engage professionals for temporary or fixed-term assignments.",
          span: 2,
        },
        {
          icon: "ia1aaca",
          title: "Full-time employees",
          text: "Discover professionals for permanent positions.",
          span: 2,
        },
        {
          icon: "i893406",
          title: "Dedicated teams",
          text: "Find professionals with complementary skills for larger projects.",
          span: 2,
        },
        {
          icon: "i0177c0",
          title: "Managed workforce",
          text: "Get additional coordination and management support for selected teams.",
          span: 2,
        },
      ],
      eyebrow: "ONE MARKETPLACE. DIFFERENT HIRING NEEDS.",
      titleWidth: 720,
      title: "Talent for short projects and long contracts",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "YOUR SKILLS DESERVE OPPORTUNITIES",
      title: "For professionals looking for work",
      lead: [
        "Build your professional presence, showcase your skills and connect with businesses looking for talent.",
      ],
      actions: [
        {
          label: "Get Started",
          href: "/find-talent",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Create your talent profile",
            text: "Present your experience, skills and professional background.",
          },
          {
            num: "02",
            title: "Showcase your portfolio",
            text: "Display completed projects, case studies and practical work.",
          },
          {
            num: "03",
            title: "Discover opportunities",
            text: "Explore freelance, contract and employment opportunities.",
          },
          {
            num: "04",
            title: "Build professional visibility",
            text: "Help potential clients and employers understand what you can do.",
          },
          {
            num: "05",
            title: "Manage career opportunities",
            text: "Organise applications and professional enquiries.",
          },
          {
            num: "06",
            title: "Grow your independent career",
            text: "Explore career development and AI-powered tools.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN A TALENT DIRECTORY",
      title: "What you get on the marketplace",
      actions: [
        {
          label: "Get Started",
          href: "/find-talent",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Specialist talent categories",
            text: "Discover professionals across AI, data, software, design and business.",
          },
          {
            num: "02",
            title: "Practical talent visibility",
            text: "Explore portfolios, experience and demonstrated skills.",
          },
          {
            num: "03",
            title: "Flexible hiring options",
            text: "Choose freelancers, contractors, employees or dedicated teams.",
          },
          {
            num: "04",
            title: "Recruitment support",
            text: "Get sourcing, screening and shortlisting assistance when needed.",
          },
          {
            num: "05",
            title: "Talent development ecosystem",
            text: "Discover eligible Ayonaire Academy professionals and other talent networks.",
          },
          {
            num: "06",
            title: "Support beyond hiring",
            text: "Explore outsourcing, global employment and workforce management.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "HIRING WITH MORE INFORMATION",
      title: "Look beyond the profile",
      actions: [
        {
          label: "Get Started",
          href: "/find-talent",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Profile & experience review",
            text: "Review professional backgrounds and relevant experience.",
          },
          {
            num: "02",
            title: "Portfolio evaluation",
            text: "Explore completed projects and examples of practical work.",
          },
          {
            num: "03",
            title: "Skills assessment",
            text: "Evaluate role-specific technical and professional skills.",
          },
          {
            num: "04",
            title: "Practical work assessment",
            text: "Assess performance through suitable work-based exercises where required.",
          },
          {
            num: "05",
            title: "References & verification",
            text: "Complete agreed identity, employment or reference checks.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      title: "Questions about the talent marketplace",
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
            q: "What is the Cavaliers OS Talent & Freelancer Marketplace?",
            a: [
              "A platform where businesses can discover professionals, freelancers and contractors for different types of work.",
            ],
          },
          {
            q: "What types of professionals can I find?",
            a: [
              "Explore talent across AI, data, software, design, marketing, operations and business functions.",
            ],
          },
          {
            q: "Can I hire freelancers for short-term projects?",
            a: ["Yes. The marketplace is designed for freelance, contract and project-based work."],
          },
          {
            q: "Are all professionals vetted?",
            a: [
              "Not automatically. Individual profiles may display completed verification checks, while assisted recruitment offers additional screening.",
            ],
          },
          {
            q: "Can Cavaliers OS help me find talent?",
            a: ["Yes. You can request candidate sourcing, screening and shortlisting support."],
          },
          {
            q: "Can I hire an entire team?",
            a: [
              "Yes. Dedicated-team recruitment and managed workforce services support multi-role requirements.",
            ],
          },
          {
            q: "Can I hire internationally?",
            a: [
              "Cross-border hiring depends on professional availability and applicable employment arrangements.",
            ],
          },
          {
            q: "How much does marketplace hiring cost?",
            a: [
              "Applicable platform and recruitment fees depend on the service and published pricing.",
            ],
          },
          {
            q: "How do freelancers join?",
            a: [
              "Create a talent account, complete your profile and follow the required application and approval process.",
            ],
          },
          {
            q: "Does registering guarantee jobs or projects?",
            a: [
              "No. Opportunities depend on client requirements, available projects and professional suitability.",
            ],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Why teams hire through Cavaliers OS",
      lead: [
        "Need a developer, designer, AI specialist or an entire team? Or good at what you do? Build your profile and connect with potential clients.",
      ],
      actions: [
        {
          label: "Post a Job",
          href: "/post-job",
          variant: "yellow",
        },
        {
          label: "Sign Up as Talent",
          href: "/join-as-talent",
          variant: "ghost",
        },
      ],
    },
  ],
};
