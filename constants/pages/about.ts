import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "about",
  template: "company",
  title: "About Us",
  description:
    "We're building a platform where professionals can grow their careers, businesses can find great talent, and teams can work and thrive.",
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
          label: "About Us",
        },
      ],
      eyebrow: "ABOUT CAVALIERS OS",
      title: "A better future for talent, careers and work",
      lead: "We're building a platform where professionals can grow their careers, businesses can find great talent, and teams can work and thrive.",
      actions: [
        {
          label: "Get to Know Us",
          href: "/about",
          variant: "green",
        },
        {
          label: "Explore Our Solutions",
          href: "/how-it-works",
          variant: "outline",
        },
      ],
      image: "/assets/images/photos/case.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "Our mission",
          value: "Talent meets opportunity",
          sub: "Africa & global markets",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Ecosystem",
          value: "Attract → Build",
          progress: 90,
        },
      ],
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "WHAT IS CAVALIERS OS?",
      titleWidth: 940,
      title: "What Cavaliers OS does",
      leadWidth: 760,
      lead: [
        "Cavaliers OS is a career, talent, hiring and workforce technology company serving professionals and businesses across Africa and global markets.",
        "We bring career development, job opportunities, recruitment, freelancing, global employment and workforce management into one ecosystem.",
        "**Our Focus:** People. Careers. Opportunities. Work.",
      ],
    },
    {
      type: "statement",
      tone: "cream",
      eyebrow: "THE PROBLEM WE'RE SOLVING",
      titleWidth: 940,
      title: "Great talent deserves great opportunities",
      leadWidth: 760,
      lead: [
        "Finding meaningful work shouldn't be harder than developing the skills to do it.",
        "And finding qualified professionals shouldn't be a constant struggle for businesses.",
        "Yet professionals face barriers to career growth, while employers deal with fragmented hiring processes and complex workforce operations.",
        "**We built Cavaliers OS to change that.**",
        "To make career growth more accessible, hiring more effective, and managing people and work simpler.",
      ],
    },
    {
      type: "cards",
      headGap: true,
      backdrop: true,
      tone: "white",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i7f7c37",
          kicker: "01",
          title: "Our mission",
          sub: "Make Careers, Hiring and Work Better for Everyone",
          text: "To equip professionals with the tools, experience and opportunities to succeed, while helping businesses attract, hire, employ and manage great talent.",
        },
        {
          icon: "ic6f087",
          kicker: "02",
          title: "Our vision",
          sub: "A World Where Talent Has No Limits",
          text: "To build a global career and workforce ecosystem where skills are recognised, opportunities are accessible and businesses can work with talent across borders.",
        },
      ],
      title: "",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          title: "Attract",
          plan: true,
          sub: "Help employers reach the right candidates",
          text: "Job advertising, applicant attraction and recruitment pipelines.",
          action: {
            label: "Explore Attract",
            href: "/attract",
            variant: "outline",
          },
        },
        {
          title: "Discover",
          plan: true,
          sub: "Help professionals find the right opportunities",
          text: "Jobs, internships, freelance opportunities and AI-powered job search tools.",
          action: {
            label: "Find Opportunities",
            href: "/jobs",
            variant: "yellow",
          },
        },
        {
          title: "Hire",
          plan: true,
          sub: "Make finding and hiring talent easier",
          text: "Talent search, specialist recruitment, freelancer marketplaces and dedicated teams.",
          action: {
            label: "Hire Talent",
            href: "/hire",
            variant: "outline",
          },
        },
        {
          title: "Employ",
          plan: true,
          sub: "Make employment across borders simpler",
          text: "Employer of Record, payroll, contractor management and outsourcing solutions.",
          action: {
            label: "Explore Global Employment",
            href: "/eor",
            variant: "outline",
          },
        },
        {
          title: "Manage",
          plan: true,
          sub: "Bring people and work together",
          text: "HR management, attendance, leave, performance, projects and workforce operations.",
          action: {
            label: "Manage Your Workforce",
            href: "/hr",
            variant: "outline",
          },
        },
        {
          title: "Build",
          plan: true,
          sub: "Help professionals grow and succeed",
          text: "AI Career Support Agents, human career services, interview preparation, job readiness and practical experience.",
          action: {
            label: "Build Your Career",
            href: "/ai-agents",
            variant: "outline",
          },
        },
      ],
      eyebrow: "SIX PILLARS. ONE ECOSYSTEM.",
      titleWidth: 860,
      title: "From career growth to workforce management",
      align: "center",
    },
    {
      type: "cards",
      tone: "white",
      columns: 4,
      layout: "grid",
      cards: [
        {
          title: "Professionals & Job Seekers",
          plan: true,
          sub: "Your career deserves more opportunities",
          text: "Discover jobs, build your professional profile, prepare for interviews and access tools that support career growth.",
          action: {
            label: "Find Opportunities",
            href: "/jobs",
            variant: "outline",
          },
        },
        {
          title: "Freelancers & Independent Talent",
          plan: true,
          sub: "Your skills can take you further",
          text: "Build your portfolio, discover freelance projects and access tools to grow your independent career.",
          action: {
            label: "Join Our Talent Marketplace",
            href: "/hire-marketplace",
            variant: "yellow",
          },
        },
        {
          title: "Employers & Businesses",
          plan: true,
          sub: "Great teams start with the right people",
          text: "Advertise jobs, recruit professionals, hire specialists and manage your workforce.",
          action: {
            label: "Start Hiring",
            href: "/hire",
            variant: "outline",
          },
        },
        {
          title: "Startups & Enterprises",
          plan: true,
          sub: "Build, expand and operate with confidence",
          text: "Access recruitment, outsourcing, employment and workforce solutions as your organisation grows.",
          action: {
            label: "Explore Business Solutions",
            href: "/how-it-works",
            variant: "outline",
          },
        },
      ],
      eyebrow: "BUILT FOR BOTH SIDES OF WORK",
      titleWidth: 860,
      title: "Who we work with",
      align: "center",
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "THE CAVALIERS OS APPROACH",
      title: "Why we started Cavaliers OS",
      actions: [
        {
          label: "Get Started",
          href: "/hire",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Career growth meets hiring",
            text: "We help professionals prepare for opportunities while helping employers discover relevant talent.",
          },
          {
            num: "02",
            title: "AI-Powered career support",
            text: "Practical AI tools help professionals improve their profiles, prepare for interviews and manage their job search.",
          },
          {
            num: "03",
            title: "Specialist talent recruitment",
            text: "Our recruitment focus includes AI, machine learning, data, software engineering, cloud and business professionals.",
          },
          {
            num: "04",
            title: "Practical experience matters",
            text: "We value demonstrated skills, portfolios, industry projects and relevant work experience.",
          },
          {
            num: "05",
            title: "Talent & freelancer marketplace",
            text: "A platform designed for discovering professionals, freelance opportunities and project-based work.",
          },
          {
            num: "06",
            title: "Beyond recruitment",
            text: "Our ecosystem extends into employment, payroll, workforce management and ongoing people operations.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      eyebrow: "FROM LEARNING TO OPPORTUNITY",
      title: "Skills are just the beginning",
      lead: [
        "Through our wider talent development ecosystem, including Ayonaire Academy, we support practical learning, professional development and career readiness.",
        "**The goal:** Help professionals develop the competence, confidence and competitiveness to pursue meaningful careers.",
      ],
      actions: [
        {
          label: "Explore Career Development",
          href: "/training",
          variant: "green",
        },
      ],
      side: {
        kind: "checklist",
        title: "Highlights",
        items: [
          "Industry-Relevant Learning",
          "Practical Projects & Portfolios",
          "Internships & Work Experience",
          "Career Development Support",
          "Interview Preparation",
          "Job & Freelance Opportunities",
        ],
      },
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i471246",
          title: "Opportunity",
          text: "We believe talent deserves a fair chance to be seen and considered.",
        },
        {
          icon: "i19e80c",
          title: "Excellence",
          text: "We value quality, professionalism and work that meets real expectations.",
        },
        {
          icon: "ibb9987",
          title: "Growth",
          text: "We believe careers, people and businesses should keep getting better.",
        },
        {
          icon: "i9a792d",
          title: "Trust",
          text: "We believe in transparency, responsible practices and dependable relationships.",
        },
        {
          icon: "i24bf81",
          title: "Innovation",
          text: "We use technology to solve practical career, hiring and workforce challenges.",
        },
        {
          icon: "i24cfea",
          title: "Impact",
          text: "We measure success by the meaningful difference our work makes.",
        },
      ],
      eyebrow: "WHAT GUIDES US",
      titleWidth: 720,
      title: "The principles behind our work",
    },
    {
      type: "statement",
      tone: "white",
      eyebrow: "THE PEOPLE BEHIND CAVALIERS OS",
      titleWidth: 940,
      title: "Built by people who believe in people",
      leadWidth: 760,
      lead: [
        "Meet the team working to create better career opportunities, hiring experiences and workforce solutions.",
      ],
      actions: [
        {
          label: "Meet Our Team",
          href: "/about",
          variant: "green",
        },
      ],
    },
    {
      type: "statement",
      tone: "cream",
      eyebrow: "WHERE WE'RE GOING",
      titleWidth: 940,
      title: "From Africa to the global workforce",
      leadWidth: 760,
      lead: [
        "We're building for a future where professionals can compete globally, companies can access talent across borders, and managing work is simpler.",
        "Our ambition is to make Cavaliers OS a trusted platform for careers, opportunities, hiring and workforce operations across Africa and beyond.",
      ],
    },
    {
      type: "cta",
      title: "What we want to change about work in Africa",
      lead: [
        "Whether you're growing your career, hiring your next employee or building a global team, there's a place for you at Cavaliers OS.",
      ],
      actions: [
        {
          label: "Find Opportunities",
          href: "/jobs",
          variant: "yellow",
        },
        {
          label: "Start Hiring",
          href: "/hire",
          variant: "ghost",
        },
        {
          label: "Partner With Us",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
