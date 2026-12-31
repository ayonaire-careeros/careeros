import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "job-search-os",
  template: "employer-solution",
  title: "Job Assistant & Job Search OS",
  description: "Job Assistant & Job Search Operating System.",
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
          label: "Job Assistant & Job Search OS",
        },
      ],
      title: "Spend less time applying and **more time interviewing**",
      lead: "Your AI job assistant finds matching roles, prepares tailored applications for your approval, tracks every step and helps you prepare for interviews and offers.",
      actions: [
        {
          label: "Start Free",
          href: "/get-started",
          variant: "green",
        },
        {
          label: "See Plans",
          href: "#pricing",
          variant: "outline",
        },
      ],
      chips: ["Daily AI matches", "Tailored applications", "Pipeline tracking"],
      image: "/assets/images/photos/in1.jpg",
      floats: [
        {
          tone: "light",
          top: "50%",
          ring: 91,
          rows: [
            {
              title: "Senior ML Engineer",
              sub: "Baobab AI · Remote",
              score: "94%",
            },
            {
              title: "Data Engineer",
              sub: "Kora Logistics · Accra",
              score: "89%",
            },
            {
              title: "Analytics Engineer",
              sub: "Meridian Bank",
              score: "86%",
            },
          ],
        },
      ],
    },
    {
      type: "marquee",
      items: [
        "Discover",
        "Match",
        "Prepare",
        "Approve",
        "Apply",
        "Follow up",
        "Interview",
        "Offer",
      ],
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          num: "01",
          title: "Endless scrolling",
          tint: true,
          text: "Hours spent on boards, mostly on roles that don’t fit.",
        },
        {
          num: "02",
          title: "Rewriting the same CV",
          tint: true,
          text: "Tailoring every application properly takes forever.",
        },
        {
          num: "03",
          title: "Losing track",
          tint: true,
          text: "Which roles did you apply to? Who replied? When should you follow up?",
        },
      ],
      titleWidth: 720,
      title: "Job hunting is a full-time job",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "bento",
      cards: [
        {
          photo: "/assets/images/photos/in2.jpg",
          title: "Daily AI matches",
          text: "Fresh, relevant roles every morning, ranked by fit.",
          span: 4,
        },
        {
          icon: "i149ad4",
          title: "Why you match",
          text: "Clear match breakdowns and skill gaps for every role.",
          span: 2,
        },
        {
          icon: "i2e693a",
          title: "Tailored materials",
          text: "Résumés and cover letters tailored per job, ready for your approval.",
          span: 2,
        },
        {
          icon: "i91feca",
          title: "Assisted apply",
          text: "One-click and assisted applications where permitted.",
          span: 2,
        },
        {
          icon: "i2554ca",
          title: "Pipeline tracker",
          text: "Saved → Applied → Interview → Offer, all in one view.",
          span: 2,
        },
        {
          icon: "i953445",
          title: "Analytics",
          text: "Response, interview and offer rates, so you know what’s working.",
          span: 6,
        },
      ],
      titleWidth: 720,
      title: "Your whole job search, run from one place",
    },
    {
      type: "pipeline",
      tone: "cream",
      titleWidth: 860,
      title: "Every application, one pipeline",
      lead: ["Move from saved to signed with reminders at every step."],
      align: "center",
      steps: [
        "Saved",
        "Preparing",
        "Review",
        "Approved",
        "Applied",
        "Follow-up",
        "Interview",
        "Offer",
        "Closed",
      ],
    },
    {
      type: "capabilities",
      tone: "white",
      titleWidth: 720,
      title: "160 capabilities. One connected product",
      lead: ["For candidates, employers and administrators. Pick a category to explore."],
      tabs: [
        {
          label: "Job search & discovery",
          icon: "i24cfea",
          title: "Job search & discovery",
          text: "Find relevant jobs from vetted and permitted sources, continuously scanned and de-duplicated.",
          count: "18 capabilities",
          items: [
            "Job assistant dashboard",
            "Job marketplace",
            "Job search",
            "Advanced filters",
            "Job details",
            "Recommended jobs",
            "Daily AI matches",
            "Saved jobs",
            "Job alerts",
            "Featured opportunities",
            "Trending categories",
            "External job aggregation from permitted sources",
            "Continuous job scanning",
            "Real-time job matching",
            "Vetted company jobs",
            "Job quality checks",
            "Duplicate & expiry detection",
            "Job source tracking",
          ],
        },
        {
          label: "AI job matching",
          icon: "ic6f087",
          title: "AI job matching",
          text: "Understand exactly why a role fits, and where you need to close gaps.",
          count: "14 capabilities",
          items: [
            "AI job search agent",
            "AI CV-to-job matcher",
            "AI matching engine",
            "Job match score",
            "Match breakdown",
            "Why you match",
            "Matched competencies",
            "Skill-gap identification",
            "Experience alignment",
            "Résumé-to-job matching",
            "Job description analyser",
            "Company research assistant",
            "Automatic job prioritisation",
            "Application prioritisation",
          ],
        },
        {
          label: "Preferences & recommendations",
          icon: "ic6f087",
          title: "Preferences & recommendations",
          text: "Tell the system what you want once. It remembers and learns.",
          count: "12 capabilities",
          items: [
            "Job preference profile",
            "Target roles",
            "Target industries",
            "Locations",
            "Remote / hybrid / on-site",
            "Employment type",
            "Salary expectations",
            "Preferred companies",
            "Like / skip / dislike",
            "Personalised recommendations",
            "Application rules",
            "Exclusion rules",
          ],
        },
        {
          label: "Application preparation",
          icon: "i7595b6",
          title: "Application preparation",
          text: "Tailored résumés and cover letters you preview and approve.",
          count: "8 capabilities",
          items: [
            "AI-tailored résumé",
            "AI-tailored cover letter",
            "AI application preparation",
            "Material preview",
            "Material approval",
            "Application checklist",
            "Assisted / one-click apply",
            "Form autofill",
          ],
        },
        {
          label: "Application automation",
          icon: "i91feca",
          title: "Application automation",
          text: "Automate repetitive work where permitted, with you in control.",
          count: "13 capabilities",
          items: [
            "Automated application workflow",
            "Application volume controls",
            "Application queue",
            "Waiting for review",
            "Approved applications",
            "Submitted applications",
            "Skipped opportunities",
            "Failed / incomplete applications",
            "Submission status",
            "Automation settings",
            "Approval-before-apply",
            "Automatic apply rules where permitted",
            "Retry / user action required",
          ],
        },
        {
          label: "Job search operating system",
          icon: "ia1aaca",
          title: "Job search operating system",
          text: "Every application, follow-up and interview in one pipeline.",
          count: "14 capabilities",
          items: [
            "Job search workflow",
            "Job targeting system",
            "Application tracker",
            "Manual application entry",
            "Application pipeline",
            "Next action tracker",
            "Follow-up reminders",
            "Application notes",
            "Recruiter notes",
            "Response tracking",
            "Recruiter response tracking",
            "Interview tracking",
            "Interview preparation integration",
            "Offer tracking",
          ],
        },
        {
          label: "Analytics",
          icon: "i149ad4",
          title: "Analytics",
          text: "See what’s working and adjust your strategy.",
          count: "13 capabilities",
          items: [
            "Application status",
            "Response rate",
            "Interview rate",
            "Offer rate",
            "Application-to-interview analytics",
            "Conversion analytics",
            "Activity analytics",
            "Application volume analytics",
            "Match quality vs interview rate",
            "Source performance",
            "Job search history",
            "CSV export",
            "Backup / history",
          ],
        },
        {
          label: "Profiles & résumé management",
          icon: "icd4dbc",
          title: "Profiles & résumé management",
          text: "Multiple résumés, one professional profile, connected to our AI agents.",
          count: "12 capabilities",
          items: [
            "Candidate account & professional profile",
            "Résumé creation & editing",
            "Résumé template selection",
            "Multiple résumé management",
            "Default résumé selection",
            "Résumé visibility settings",
            "Personal information & summary",
            "Work experience & education",
            "Skills, projects & certifications",
            "AI career feedback engine",
            "AI résumé improvement recommendations",
            "Target role recommendations",
          ],
        },
        {
          label: "Advanced application & submission",
          icon: "i7595b6",
          title: "Advanced application & submission",
          text: "A complete application flow, with status updates straight from employers.",
          count: "11 capabilities",
          items: [
            "Multi-step application form",
            "Résumé selection per application",
            "Cover letter selection or AI generation",
            "Expected salary input",
            "Availability / start date",
            "Application preview & confirmation",
            "Submission history",
            "Employer-connected application status",
            "Status email notifications",
            "Interview invitation notifications",
            "Offer & hiring status notifications",
          ],
        },
        {
          label: "Employer dashboard",
          icon: "i66f7a7",
          title: "Employer dashboard",
          text: "Company profile, branding and vacancies for employers.",
          count: "10 capabilities",
          items: [
            "Employer dashboard",
            "Employer account & company profile",
            "Company information & branding",
            "Industry & social links",
            "Active & closed job listings",
            "Recent applications overview",
            "Job posting & vacancy management",
            "Job editing & publishing",
            "Job status management",
            "Applicant management dashboard",
          ],
        },
        {
          label: "AI job posting assistance",
          icon: "ic6f087",
          title: "AI job posting assistance",
          text: "Write better job posts in minutes.",
          count: "7 capabilities",
          items: [
            "AI job description generator",
            "AI requirements generator",
            "AI responsibilities generator",
            "AI benefits description generator",
            "AI skills & tags recommendations",
            "AI salary range suggestions",
            "Job description quality review",
          ],
        },
        {
          label: "AI screening & applicant tracking",
          icon: "ic6f087",
          title: "AI screening & applicant tracking",
          text: "Explainable screening that supports human decisions.",
          count: "15 capabilities",
          items: [
            "AI résumé parsing",
            "Candidate-to-job matching",
            "AI screening dashboard",
            "Match & screening score",
            "Skills match breakdown",
            "Experience alignment",
            "Screening explanation",
            "Candidate shortlisting",
            "Evaluation notes",
            "Applicant status management",
            "Interview scheduling",
            "Interview feedback & evaluation",
            "Hiring decision tracking",
            "Candidate communication",
            "Screening coverage & processing status",
          ],
        },
        {
          label: "Administration & access control",
          icon: "id89e2e",
          title: "Administration & access control",
          text: "Approvals, moderation and oversight for a trusted platform.",
          count: "13 capabilities",
          items: [
            "Candidate registration & authentication",
            "Employer registration & authentication",
            "Candidate application review",
            "Employer application review",
            "Role-based access control",
            "Admin dashboard",
            "Candidate account management",
            "Employer & company management",
            "Job listing moderation",
            "Activity monitoring",
            "Email & notification management",
            "AI service error & retry handling",
            "Audit logs & reporting",
          ],
        },
      ],
    },
    {
      type: "split",
      tone: "green",
      title: "You stay in control",
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Approval before apply",
            text: "Nothing is submitted without your OK.",
          },
          {
            num: "02",
            title: "Volume controls",
            text: "Decide how many applications go out and where.",
          },
          {
            num: "03",
            title: "Permitted sources only",
            text: "We only aggregate jobs from sources that allow it.",
          },
          {
            num: "04",
            title: "Human-first screening",
            text: "For employers, AI screening is explainable and never auto-rejects on its own.",
          },
        ],
      },
    },
    {
      type: "aiPlans",
      footer: {
        note: "Monthly allowances reset every month, including on yearly plans. Browsing jobs, viewing saved jobs and updating an application’s status never use AI credits.",
      },
      tone: "white",
      eyebrow: "JOB SEARCH OS PRICING",
      title: "Find the right plan for your job search",
      lead: [
        "From finding opportunities to managing applications and preparing for interviews, choose the support that works for you.",
      ],
      strip: {
        title: "Custom Job OS",
        text: "Tailored packages for career centres, academies, universities and organisations supporting many job seekers.",
        actions: [{ label: "Build a custom package", href: "/#custom-job-os", variant: "outline" }],
      },
      plans: [
        {
          name: "Free",
          price: {
            monthly: "$0",
            note: "forever",
          },
          desc: "Start your job search with discovery, basic matching and application tracking.",
          features: [
            {
              text: "Job discovery",
            },
            {
              text: "5 AI matches / month",
            },
            {
              text: "Save up to 10 jobs",
            },
            {
              text: "Track 5 applications",
            },
            {
              text: "1 free résumé build",
            },
            {
              text: "Basic job alerts",
            },
          ],
          cta: {
            label: "Start Free",
            href: "/get-started",
            variant: "outline",
          },
        },
        {
          name: "Job Search Pro",
          price: {
            monthly: "$9",
            note: "/month",
            yearly: "$7.20",
          },
          billed: {
            monthly: "Billed monthly",
            yearly: "Billed $86.40 yearly",
          },
          desc: "Search smarter. Stay organised. Find more relevant roles and keep every application on track.",
          features: [
            {
              text: "Unlimited job browsing",
            },
            {
              text: "50 AI matches / month",
            },
            {
              text: "Unlimited saved jobs",
            },
            {
              text: "Unlimited application tracking",
            },
            {
              text: "20 AI preparation uses / month",
            },
            {
              text: "Follow-up reminders",
            },
            {
              text: "Job search analytics",
            },
          ],
          cta: {
            label: "Get Pro",
            request: {
              kind: "pro",
              name: "Job Search Pro",
              title: "Get Job Search Pro",
              text: "Choose how you’d like to pay. Your monthly allowances reset every month.",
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
          name: "Complete Job OS",
          price: {
            monthly: "$19",
            note: "/month",
            yearly: "$15.20",
          },
          billed: {
            monthly: "Billed monthly",
            yearly: "Billed $182.40 yearly",
          },
          desc: "Manage your entire job search, with advanced AI help, application workflows and deeper insights.",
          features: [
            {
              text: "Everything in Pro",
            },
            {
              text: "200 AI matches / month",
            },
            {
              text: "60 AI preparation uses / month",
            },
            {
              text: "Application queue",
            },
            {
              text: "Permitted assisted applications",
            },
            {
              text: "Interview & offer tracking",
            },
            {
              text: "Advanced analytics",
            },
          ],
          cta: {
            label: "Get Complete",
            request: {
              kind: "pro",
              name: "Complete Job OS",
              title: "Get Complete Job OS",
              text: "Choose how you’d like to pay. Your monthly allowances reset every month.",
              monthly: "$19",
              yearly: "$182.40",
            },
            href: "/get-started",
            variant: "outline",
          },
        },
      ],
      id: "pricing",
    },
    {
      type: "aiTabs",
      tone: "cream",
      title: "Explore Job OS features",
      lead: ["92 capabilities across seven categories. Select a category to see what’s inside."],
      tabs: [
        {
          id: "discovery",
          label: "A. Job search & discovery",
          title: "A. Job search & discovery",
          count: "18 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Job Search Dashboard",
            },
            {
              icon: "i2f6721",
              label: "Job Listings & Discovery",
            },
            {
              icon: "i2f6721",
              label: "Advanced Job Search Filters",
            },
            {
              icon: "i2f6721",
              label: "Keyword & Role Search",
            },
            {
              icon: "i2f6721",
              label: "Location-Based Search",
            },
            {
              icon: "i2f6721",
              label: "Remote & Hybrid Jobs",
            },
            {
              icon: "i2f6721",
              label: "Internships & Entry-Level Jobs",
            },
            {
              icon: "i2f6721",
              label: "International Job Discovery",
            },
            {
              icon: "i2f6721",
              label: "Company-Based Job Search",
            },
            {
              icon: "i2f6721",
              label: "Industry-Based Job Search",
            },
            {
              icon: "i2f6721",
              label: "Saved Job Searches",
            },
            {
              icon: "i2f6721",
              label: "Job Bookmarks & Collections",
            },
            {
              icon: "i2f6721",
              label: "Job Alerts",
            },
            {
              icon: "i2f6721",
              label: "New Job Notifications",
            },
            {
              icon: "i2f6721",
              label: "Recently Posted Jobs",
            },
            {
              icon: "i2f6721",
              label: "Job Detail Analysis",
            },
            {
              icon: "i2f6721",
              label: "Duplicate Job Detection",
            },
            {
              icon: "i2f6721",
              label: "Job Opportunity Research",
            },
          ],
        },
        {
          id: "matching",
          label: "B. AI job matching",
          title: "B. AI job matching",
          count: "14 features",
          tools: [
            {
              icon: "i2f6721",
              label: "AI Job Matching",
            },
            {
              icon: "i2f6721",
              label: "Job Match Scores",
            },
            {
              icon: "i2f6721",
              label: "Skills-Based Matching",
            },
            {
              icon: "i2f6721",
              label: "Experience Matching",
            },
            {
              icon: "i2f6721",
              label: "Qualification Matching",
            },
            {
              icon: "i2f6721",
              label: "Role Suitability Analysis",
            },
            {
              icon: "i2f6721",
              label: "Job Description Analysis",
            },
            {
              icon: "i2f6721",
              label: "Matching Explanations",
            },
            {
              icon: "i2f6721",
              label: "Eligibility Assessment",
            },
            {
              icon: "i2f6721",
              label: "AI Job Ranking",
            },
            {
              icon: "i2f6721",
              label: "Skills Gap Detection",
            },
            {
              icon: "i2f6721",
              label: "Job Match Recommendations",
            },
            {
              icon: "i2f6721",
              label: "AI Opportunity Shortlisting",
            },
            {
              icon: "i2f6721",
              label: "Match Feedback & Refinement",
            },
          ],
        },
        {
          id: "prefs",
          label: "C. Preferences & recommendations",
          title: "C. Preferences & recommendations",
          count: "12 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Job Preferences",
            },
            {
              icon: "i2f6721",
              label: "Preferred Roles",
            },
            {
              icon: "i2f6721",
              label: "Preferred Locations",
            },
            {
              icon: "i2f6721",
              label: "Remote Work Preferences",
            },
            {
              icon: "i2f6721",
              label: "Salary Preferences",
            },
            {
              icon: "i2f6721",
              label: "Employment Type Preferences",
            },
            {
              icon: "i2f6721",
              label: "Industry Preferences",
            },
            {
              icon: "i2f6721",
              label: "Experience-Level Preferences",
            },
            {
              icon: "i2f6721",
              label: "Preferred Companies",
            },
            {
              icon: "i2f6721",
              label: "Excluded Companies & Roles",
            },
            {
              icon: "i2f6721",
              label: "Personalised Recommendations",
            },
            {
              icon: "i2f6721",
              label: "Preference Updates",
            },
          ],
        },
        {
          id: "prep",
          label: "D. Application preparation",
          title: "D. Application preparation",
          count: "8 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Application Readiness Review",
            },
            {
              icon: "i2f6721",
              label: "Job-Specific Résumé Suggestions",
            },
            {
              icon: "i2f6721",
              label: "Résumé Tailoring Assistance",
            },
            {
              icon: "i2f6721",
              label: "Cover Letter Preparation",
            },
            {
              icon: "i2f6721",
              label: "Application Question Assistance",
            },
            {
              icon: "i2f6721",
              label: "Supporting Document Checklist",
            },
            {
              icon: "i2f6721",
              label: "Application Quality Review",
            },
            {
              icon: "i2f6721",
              label: "Pre-Submission Review",
            },
          ],
        },
        {
          id: "auto",
          label: "E. Application automation",
          title: "E. Application automation",
          count: "13 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Application Queue",
            },
            {
              icon: "i2f6721",
              label: "Application Workflow Rules",
            },
            {
              icon: "i2f6721",
              label: "Supported Application Form Assistance",
            },
            {
              icon: "i2f6721",
              label: "Application Data Reuse",
            },
            {
              icon: "i2f6721",
              label: "AI Application Preparation",
            },
            {
              icon: "i2f6721",
              label: "Application Scheduling",
            },
            {
              icon: "i2f6721",
              label: "User Approval Before Submission",
            },
            {
              icon: "i2f6721",
              label: "Supported Application Submission",
            },
            {
              icon: "i2f6721",
              label: "Submission Confirmation",
            },
            {
              icon: "i2f6721",
              label: "Automation Failure Alerts",
            },
            {
              icon: "i2f6721",
              label: "Duplicate Application Prevention",
            },
            {
              icon: "i2f6721",
              label: "Application Retry Controls",
            },
            {
              icon: "i2f6721",
              label: "Automation History",
            },
          ],
        },
        {
          id: "track",
          label: "F. Job search workflow & tracking",
          title: "F. Job search workflow & tracking",
          count: "14 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Application Pipeline",
            },
            {
              icon: "i2f6721",
              label: "Application Status Tracking",
            },
            {
              icon: "i2f6721",
              label: "Application Timeline",
            },
            {
              icon: "i2f6721",
              label: "Follow-Up Reminders",
            },
            {
              icon: "i2f6721",
              label: "Recruiter Contact Tracking",
            },
            {
              icon: "i2f6721",
              label: "Interview Scheduling",
            },
            {
              icon: "i2f6721",
              label: "Interview Tracker",
            },
            {
              icon: "i2f6721",
              label: "Offer Tracking",
            },
            {
              icon: "i2f6721",
              label: "Application Notes",
            },
            {
              icon: "i2f6721",
              label: "Job Search Calendar",
            },
            {
              icon: "i2f6721",
              label: "Weekly Job Search Goals",
            },
            {
              icon: "i2f6721",
              label: "Job Search Activity History",
            },
            {
              icon: "i2f6721",
              label: "Opportunity Prioritisation",
            },
            {
              icon: "i2f6721",
              label: "Job Search Workspace",
            },
          ],
        },
        {
          id: "analytics",
          label: "G. Job search analytics",
          title: "G. Job search analytics",
          count: "13 features",
          tools: [
            {
              icon: "i2f6721",
              label: "Applications Submitted",
            },
            {
              icon: "i2f6721",
              label: "Application Activity Trends",
            },
            {
              icon: "i2f6721",
              label: "Interview Conversion Tracking",
            },
            {
              icon: "i2f6721",
              label: "Application Response Rates",
            },
            {
              icon: "i2f6721",
              label: "Job Match Performance",
            },
            {
              icon: "i2f6721",
              label: "Application Outcomes",
            },
            {
              icon: "i2f6721",
              label: "Search Activity Summary",
            },
            {
              icon: "i2f6721",
              label: "Job Search Funnel",
            },
            {
              icon: "i2f6721",
              label: "Weekly Progress Reports",
            },
            {
              icon: "i2f6721",
              label: "Application Source Insights",
            },
            {
              icon: "i2f6721",
              label: "Job Search Productivity",
            },
            {
              icon: "i2f6721",
              label: "Opportunity Performance Insights",
            },
            {
              icon: "i2f6721",
              label: "Career Search Recommendations",
            },
          ],
        },
      ],
    },
    {
      type: "table",
      compact: true,
      note: "An AI use is one completed AI action, such as a match or a tailored résumé suggestion. Ordinary browsing, viewing a saved job or updating an application status never uses AI credits.",
      title: "Which features belong in each plan",
      lead: ["Every plan covers all seven categories. What changes is how much you can use."],
      tone: "white",
      head: ["Feature category", "Free", "Job Search Pro", "Complete Job OS"],
      rows: [
        ["A. Job search & discovery", "Basic", "Full", "Full"],
        ["B. AI job matching", "5 / month", "50 / month", "200 / month"],
        ["C. Preferences & recommendations", "Basic", "Full", "Full"],
        [
          "D. Application preparation",
          "Limited preview",
          "20 AI uses / month",
          "60 AI uses / month",
        ],
        ["E. Application automation", "—", "Basic preparation", "Advanced, permitted workflows"],
        ["F. Job search workflow", "5 tracked applications", "Unlimited", "Unlimited"],
        ["G. Job search analytics", "Basic", "Standard", "Advanced"],
        ["Interview & offer management", "Basic tracking", "Full tracking", "Full tracking"],
        ["Follow-up workflows", "Manual", "Reminders", "Advanced workflow assistance"],
        ["Reports & exports", "Limited", "Standard", "Advanced"],
      ],
    },
    {
      type: "packageBuilder",
      tone: "cream",
      eyebrow: "CUSTOM JOB OS",
      title: "Supporting many job seekers? Build a custom package",
      lead: "Flexible pricing for career coaches, job placement teams, academies, universities and employers.",
      typeLabel: "Organisation type",
      types: [
        {
          label: "Career centre",
          selected: false,
        },
        {
          label: "Academy",
          selected: true,
        },
        {
          label: "Enterprise",
          selected: false,
        },
      ],
      sizeLabel: "Number of job seekers",
      sizes: [
        {
          label: "1–50",
          selected: false,
        },
        {
          label: "51–200",
          selected: true,
        },
        {
          label: "201–1,000",
          selected: false,
        },
        {
          label: "1,000+",
          selected: false,
        },
      ],
      solutionsLabel: "Included solutions",
      solutions: [
        {
          label: "Job Search OS access",
          checked: true,
        },
        {
          label: "Job matching & recommendations",
          checked: true,
        },
        {
          label: "Application tracking",
          checked: true,
        },
        {
          label: "Application automation",
          checked: true,
        },
        {
          label: "Interview & offer management",
          checked: false,
        },
        {
          label: "Analytics & reporting",
          checked: false,
        },
        {
          label: "Coach dashboards",
          checked: false,
        },
        {
          label: "Student / candidate management",
          checked: false,
        },
        {
          label: "Human career support",
          checked: false,
        },
        {
          label: "Custom integrations",
          checked: false,
        },
      ],
      summary: {
        title: "Package summary",
        submit: "Request Custom Pricing",
        note: "Quote-based. We’ll confirm pricing for your package.",
      },
    },
    {
      type: "table",
      compact: true,
      title: "Pay monthly, or save 20% yearly",
      lead: ["Yearly plans keep the same monthly allowances, which reset every month."],
      tone: "white",
      head: ["Plan", "Monthly", "Yearly (20% off)", "Yearly, per month"],
      rows: [
        ["Free", "$0", "$0", "—"],
        ["Job Search Pro", "$9", "$86.40", "$7.20"],
        ["Complete Job OS", "$19", "$182.40", "$15.20"],
        ["Custom", "Quote-based", "Quote-based", "—"],
      ],
    },
    {
      type: "allowances",
      footer: {
        links: [{ label: "See AI Career Agents pricing →", href: "/ai-pricing", start: true }],
      },
      tone: "white",
      title: "How your plan works",
      lead: ["A few rules that keep Job Search OS fair and in your hands."],
      items: [
        {
          num: "01",
          title: "One free résumé, shared",
          text: "Your one free résumé build is shared with AI Career Agents. Opening Job Search OS doesn’t add a second one.",
        },
        {
          num: "02",
          title: "You approve every application",
          text: "We only automate steps the job platform and your permissions allow. You review each submission and stay in control. There are no unlimited automated submissions.",
        },
        {
          num: "03",
          title: "AI Career Agents stay separate",
          text: "Job Search OS includes the AI help you need to prepare and manage applications. The full Résumé, LinkedIn, Interview, Portfolio and Freelancer AI libraries are sold separately.",
        },
        {
          num: "04",
          title: "No guaranteed outcomes",
          text: "No plan promises interviews, job offers or employment. We help you search, prepare and stay organised.",
        },
      ],
    },
    {
      type: "steps",
      tone: "cream",
      steps: [
        {
          num: "01",
          title: "Create account",
          text: "Free sign-up.",
        },
        {
          num: "02",
          title: "Complete your application",
          text: "Profile and preferences.",
        },
        {
          num: "03",
          title: "Quick review",
          text: "Usually within 48 hours.",
        },
        {
          num: "04",
          title: "Start matching",
          text: "Your dashboard goes live.",
        },
      ],
      titleWidth: 720,
      title: "Onboarding takes minutes",
    },
    {
      type: "note",
      inside: true,
      text: "Candidates and employers go through a short review. Registration does not mean automatic approval.",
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
            q: "Will it apply to jobs without me?",
            a: [
              "No. We only automate steps the job platform and your permissions allow, and you review and approve each application before it’s submitted.",
            ],
          },
          {
            q: "Does it work with my existing CV?",
            a: [
              "Yes. Upload your CV and the AI builds your profile, then tailors versions for each role.",
            ],
          },
          {
            q: "Is there an employer version?",
            a: ["Yes. Employers get job posting, AI-assisted screening and applicant tracking."],
          },
          {
            q: "How is my data used?",
            a: [
              "Only to run your job search. We never sell your data, and you control visibility.",
            ],
          },
          {
            q: "What does the Job Assistant do?",
            a: [
              "It helps you find matching roles, tailor your applications and keep track of every job you apply to.",
            ],
          },
          {
            q: "Can it tailor my CV for each job?",
            a: [
              "Yes. It suggests changes to your CV and cover letter based on each job description. You review everything before sending.",
            ],
          },
          {
            q: "How does the application tracker work?",
            a: [
              "Every application, interview and offer is saved on one board, so you always know what’s next.",
            ],
          },
          {
            q: "Will I get job alerts?",
            a: ["Yes. Set your preferences and get alerts when new roles match your skills."],
          },
          {
            q: "Is it free?",
            a: [
              "You can start free with job discovery, 5 AI matches a month and tracking for up to 5 applications. Job Search Pro ($9 a month) and Complete Job OS ($19 a month) add more matches, AI preparation and application workflows.",
            ],
          },
          {
            q: "Can I use it on my phone?",
            a: ["Yes. It works in your mobile browser, so you can track applications on the go."],
          },
        ],
      },
    },
    {
      type: "cta",
      title: "Put your job search on autopilot, with you at the wheel",
      lead: ["Start free today."],
      actions: [
        {
          label: "Start Free",
          href: "/get-started",
          variant: "yellow",
        },
        {
          label: "Talk to Us",
          href: "/contact",
          variant: "ghost",
        },
      ],
    },
  ],
};
