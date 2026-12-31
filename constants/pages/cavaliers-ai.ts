import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "cavaliers-ai",
  template: "employer-solution",
  title: "Cavaliers OS AI",
  description:
    "Hire AI engineers, researchers and domain experts. Build specialist teams for AI development, model training, evaluation and deployment.",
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
          label: "Cavaliers OS AI",
        },
      ],
      eyebrow: "HIRE · AI TALENT · EXPERT WORKFORCE",
      title: "Hire and train the people who build your AI",
      lead: "Hire AI engineers, researchers and domain experts. Build specialist teams for AI development, model training, evaluation and deployment.",
      actions: [
        {
          label: "Hire AI Talent",
          href: "/cavaliers-ai",
          variant: "green",
        },
        {
          label: "Join as an AI Expert",
          href: "/join-as-talent",
          variant: "outline",
        },
      ],
      chips: [
        "AI Engineers",
        "AI Researchers",
        "LLM Specialists",
        "Human Evaluation",
        "Dedicated AI Teams",
      ],
      image: "/assets/images/photos/ai.jpg",
      floats: [
        {
          tone: "light",
          top: "60px",
          label: "AI team",
          value: "LLM Engineer · 2",
          sub: "Shortlist in review",
        },
        {
          tone: "dark",
          left: "24px",
          bottom: "40px",
          label: "Evaluation project",
          value: "12 domain experts",
          progress: 58,
        },
      ],
    },
    {
      type: "glance",
      tone: "white",
      eyebrow: "BUILT FOR THE AI ECONOMY",
      titleWidth: 720,
      title: "Specialists for every stage of your AI work",
      items: [
        {
          title: "Who is it for?",
          text: "AI labs, research teams, startups, enterprises and AI professionals.",
        },
        {
          title: "What problem do we solve?",
          text: "AI talent shortages, specialist hiring challenges and workforce complexity.",
        },
        {
          title: "What do we provide?",
          text: "AI recruitment, expert contributors, dedicated teams and workforce support.",
        },
        {
          title: "What can you expect?",
          text: "Relevant professionals, structured sourcing and suitable engagement models.",
        },
        {
          title: "Why Cavaliers OS?",
          text: "AI talent specialisation, skills-based assessment and career development.",
        },
        {
          title: "What's next?",
          text: "Share your hiring requirements or apply to join our talent network.",
        },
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
          icon: "i44f264",
          kicker: "01",
          title: "AI talent search & recruitment",
          sub: "Find specialists who can build",
          text: "Recruit AI engineers, researchers, machine learning specialists and experienced technical professionals.",
        },
        {
          icon: "i893406",
          kicker: "02",
          title: "Human data & AI evaluation workforce",
          sub: "Bring human expertise into AI development",
          text: "Build contributor teams for model evaluation, annotation, feedback and quality review.",
        },
        {
          icon: "i99789d",
          kicker: "03",
          title: "Dedicated AI teams & outsourcing",
          sub: "Build the team behind your AI projects",
          text: "Engage AI, data and engineering professionals for defined projects or ongoing work.",
        },
        {
          icon: "i0177c0",
          kicker: "04",
          title: "AI workforce management",
          sub: "Manage your people beyond recruitment",
          text: "Explore onboarding, contractor management, employment, payroll and workforce operations.",
        },
      ],
      eyebrow: "FOUR WAYS TO BUILD YOUR AI TEAM",
      titleWidth: 720,
      title: "How we support your team",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "id58439",
          title: "AI engineers",
          text: "Build and integrate AI-powered applications and systems.",
        },
        {
          icon: "ic6f087",
          title: "Machine learning engineers",
          text: "Develop, train, evaluate and deploy machine learning models.",
        },
        {
          icon: "idfd41e",
          title: "Generative AI engineers",
          text: "Build applications using generative models and foundation models.",
        },
        {
          icon: "i24cfea",
          title: "LLM engineers",
          text: "Develop LLM applications, retrieval systems and model integrations.",
        },
        {
          icon: "i91feca",
          title: "Agentic AI engineers",
          text: "Build AI agents, tool integrations and automated workflows.",
        },
        {
          icon: "i99789d",
          title: "AI researchers",
          text: "Support research, experimentation and model development.",
        },
        {
          icon: "i127047",
          title: "Forward deployed AI engineers",
          text: "Implement AI solutions within real business environments.",
        },
        {
          icon: "ie80c45",
          title: "MLOps & LLMOps engineers",
          text: "Manage deployment, monitoring and production AI infrastructure.",
        },
        {
          icon: "i471246",
          title: "NLP & computer vision engineers",
          text: "Develop language, image and visual intelligence systems.",
        },
        {
          icon: "i7595b6",
          title: "AI product managers",
          text: "Guide AI product strategy, discovery and delivery.",
        },
      ],
      eyebrow: "AI · MACHINE LEARNING · RESEARCH · ENGINEERING",
      titleWidth: 720,
      title: "Hire the experts behind intelligent systems",
    },
    {
      type: "cards",
      tone: "cream",
      columns: 3,
      layout: "bento",
      cards: [
        {
          icon: "i016f3d",
          title: "Legal & compliance experts",
          text: "Review legal reasoning, regulatory accuracy and compliance-related outputs.",
          span: 4,
        },
        {
          icon: "ibb9987",
          title: "Finance & risk specialists",
          text: "Evaluate financial reasoning, calculations and risk-related responses.",
          span: 2,
        },
        {
          icon: "if674cd",
          title: "Healthcare professionals",
          text: "Review medical information and domain-specific model responses.",
          span: 2,
        },
        {
          icon: "i506ad5",
          title: "Language & cultural experts",
          text: "Evaluate translations, dialects, cultural relevance and local language accuracy.",
          span: 2,
        },
        {
          icon: "i9a792d",
          title: "Engineering & technical experts",
          text: "Assess technical reasoning, coding outputs and engineering knowledge.",
          span: 2,
        },
        {
          icon: "i99789d",
          title: "Research & domain specialists",
          text: "Support evaluation tasks requiring specialist industry knowledge.",
          span: 6,
        },
      ],
      eyebrow: "HUMAN INTELLIGENCE BEHIND BETTER AI",
      titleWidth: 720,
      title: "Good AI still needs human judgement",
      lead: [
        "Build expert contributor teams to evaluate AI outputs, improve quality and assess real-world performance.",
      ],
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "HUMAN DATA · MODEL EVALUATION · QUALITY ASSURANCE",
      title: "Better AI starts with better evaluation",
      actions: [
        {
          label: "Get Started",
          href: "#apply",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Expert model evaluation",
            text: "Review AI responses against relevant professional standards.",
          },
          {
            num: "02",
            title: "Human feedback",
            text: "Provide structured expert feedback for model improvement.",
          },
          {
            num: "03",
            title: "Data annotation & labelling",
            text: "Support dataset preparation, categorisation and quality checks.",
          },
          {
            num: "04",
            title: "AI safety & red teaming",
            text: "Test model behaviour for harmful, unreliable or inappropriate outputs.",
          },
          {
            num: "05",
            title: "Language & cultural evaluation",
            text: "Assess regional languages, expressions and contextual accuracy.",
          },
          {
            num: "06",
            title: "Benchmark & dataset development",
            text: "Develop evaluation tasks, scoring rubrics and expert-reviewed datasets.",
          },
        ],
      },
    },
    {
      type: "split",
      tone: "cream",
      eyebrow: "LOCAL KNOWLEDGE. GLOBAL RELEVANCE.",
      title: "Build AI that understands the markets it serves",
      lead: [
        "AI models need reliable expertise across the languages, industries and communities where they operate. Cavaliers OS connects AI companies with relevant African technical and domain professionals for suitable projects.",
      ],
      side: {
        kind: "chipGroups",
        groups: [
          {
            title: "African languages",
            chips: ["Yoruba", "Hausa", "Igbo", "Nigerian Pidgin", "Swahili", "Arabic", "French"],
          },
          {
            title: "Local industry knowledge",
            chips: ["Finance", "Healthcare", "Law", "Commerce", "Education", "Technology"],
          },
          {
            title: "Cultural & contextual evaluation",
            chips: [
              "Regional expressions",
              "Local practices",
              "Cultural relevance",
              "Context-specific reasoning",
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
          title: "Share your requirements",
          text: "Tell us the roles, specialist skills, project scope and budget.",
        },
        {
          num: "02",
          title: "We identify suitable talent",
          text: "We source relevant professionals through our talent and recruitment channels.",
        },
        {
          num: "03",
          title: "Assess & shortlist",
          text: "Review relevant skills, experience and applicable assessment results.",
        },
        {
          num: "04",
          title: "Select your team",
          text: "Interview candidates or agree on a suitable expert contributor group.",
        },
        {
          num: "05",
          title: "Begin the engagement",
          text: "Complete onboarding and start under agreed employment or project arrangements.",
        },
      ],
      eyebrow: "OUR AI TALENT & WORKFORCE PROCESS",
      titleWidth: 720,
      title: "From your requirements to the right experts",
      id: "how",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          num: "01",
          title: "AI & ML professionals",
          tint: true,
          text: "Explore roles in AI engineering, machine learning, generative AI and research.",
        },
        {
          num: "02",
          title: "Technical specialists",
          tint: true,
          text: "Discover opportunities in software engineering, data, cloud and AI infrastructure.",
        },
        {
          num: "03",
          title: "Domain experts",
          tint: true,
          text: "Explore suitable projects requiring professional expertise in law, finance, healthcare and other fields.",
        },
        {
          num: "04",
          title: "Language specialists",
          tint: true,
          text: "Contribute to language evaluation, translation and cultural assessment projects.",
        },
        {
          num: "05",
          title: "AI evaluators & contributors",
          tint: true,
          text: "Explore model evaluation, human feedback and dataset quality projects.",
        },
        {
          num: "06",
          title: "Independent professionals",
          tint: true,
          text: "Find freelance, contract and project-based opportunities.",
        },
      ],
      eyebrow: "YOUR EXPERTISE DESERVES OPPORTUNITIES",
      titleWidth: 720,
      title: "Put your skills to work on real AI projects",
      lead: [
        "Join the Cavaliers OS talent network and explore relevant opportunities with AI labs, technology companies and businesses.",
      ],
    },
    {
      type: "split",
      tone: "green",
      eyebrow: "MORE THAN AI RECRUITMENT",
      title: "What we bring to your AI projects",
      actions: [
        {
          label: "Get Started",
          href: "#apply",
          variant: "yellow",
        },
      ],
      side: {
        kind: "features",
        items: [
          {
            num: "01",
            title: "Specialist AI Talent Network",
            text: "Find professionals across AI engineering, research, data and technical disciplines.",
          },
          {
            num: "02",
            title: "Skills-based recruitment",
            text: "Evaluate relevant experience, technical skills and practical work.",
          },
          {
            num: "03",
            title: "AI talent development pipeline",
            text: "Discover eligible professionals from Ayonaire Academy and other talent networks.",
          },
          {
            num: "04",
            title: "Flexible workforce solutions",
            text: "Choose permanent hiring, contract talent, expert contributors or dedicated teams.",
          },
          {
            num: "05",
            title: "Global employment support",
            text: "Explore EOR, payroll and contractor arrangements in available markets.",
          },
          {
            num: "06",
            title: "Workforce management",
            text: "Organise team records, tasks, performance and relevant HR operations.",
          },
        ],
      },
    },
    {
      type: "cards",
      backdrop: true,
      tone: "cream",
      columns: 2,
      layout: "grid",
      cards: [
        {
          icon: "i44f264",
          kicker: "01",
          title: "AI talent recruitment",
          sub: "Hire professionals into your organisation",
          text: "Suitable for permanent, contract and specialist technical roles.",
        },
        {
          icon: "i7ad64d",
          kicker: "02",
          title: "Expert contributor projects",
          sub: "Access specialists for defined evaluation tasks",
          text: "Suitable for human feedback, model assessment and data-quality projects.",
        },
        {
          icon: "i893406",
          kicker: "03",
          title: "Dedicated AI teams",
          sub: "Build a team for ongoing technical work",
          text: "Suitable for AI development, engineering and technical project requirements.",
        },
        {
          icon: "i0177c0",
          kicker: "04",
          title: "Managed AI workforce",
          sub: "Get support coordinating your AI contributors",
          text: "Suitable for agreed contributor operations, administration and reporting.",
        },
      ],
      eyebrow: "FLEXIBLE WAYS TO WORK WITH US",
      titleWidth: 720,
      title: "Choose the right arrangement for your AI team",
    },
    {
      type: "cards",
      tone: "white",
      columns: 3,
      layout: "grid",
      cards: [
        {
          icon: "i016f3d",
          title: "Relevant professional expertise",
          text: "Review qualifications and domain experience against project requirements.",
        },
        {
          icon: "idfb441",
          title: "Skills & quality assessment",
          text: "Use appropriate tests and evaluation criteria for selected contributors.",
        },
        {
          icon: "i24cfea",
          title: "Clear work agreements",
          text: "Define responsibilities, deliverables, payment terms and working arrangements.",
        },
        {
          icon: "i24bf81",
          title: "Data confidentiality",
          text: "Apply appropriate confidentiality and access requirements for sensitive projects.",
        },
        {
          icon: "ie41bf0",
          title: "Contributor support",
          text: "Establish clear communication, feedback and appropriate support processes.",
        },
        {
          icon: "i471246",
          title: "Quality monitoring",
          text: "Assess completed work using agreed quality standards and evaluation rubrics.",
        },
      ],
      eyebrow: "TRUST · QUALITY · ACCOUNTABILITY",
      titleWidth: 720,
      title: "The right standards for human-led AI work",
    },
    {
      type: "split",
      tone: "cream",
      title: "Questions about AI talent & workforce solutions",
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
            q: "What AI professionals can Cavaliers OS help us hire?",
            a: [
              "We support hiring across AI engineering, machine learning, LLMs, AI research, agentic AI, data and MLOps.",
            ],
          },
          {
            q: "Can you help us build a complete AI team?",
            a: [
              "Yes. Our dedicated-team and recruitment services support multi-role AI and technical hiring.",
            ],
          },
          {
            q: "Do you provide experts for AI model evaluation?",
            a: [
              "We can discuss contributor sourcing for model evaluation, human feedback and domain-specific assessments, subject to project scope and available expertise.",
            ],
          },
          {
            q: "Can we recruit AI researchers and senior specialists?",
            a: [
              "Yes. Our recruitment offering includes specialist, senior and research-focused positions.",
            ],
          },
          {
            q: "Do you support data annotation projects?",
            a: [
              "Data annotation and quality-review requirements can be considered under our human data workforce offering.",
            ],
          },
          {
            q: "Can you source African language experts?",
            a: [
              "We can review language-specific requirements based on available native speakers and qualified contributors.",
            ],
          },
          {
            q: "Are all AI professionals vetted?",
            a: [
              "Screening varies by candidate and engagement. It may include technical assessments, portfolio reviews, interviews and verification checks.",
            ],
          },
          {
            q: "Can AI professionals apply to join the network?",
            a: [
              "Yes. Eligible professionals can register, complete their profiles and apply for relevant opportunities.",
            ],
          },
          {
            q: "Can you help employ international AI talent?",
            a: ["EOR and workforce arrangements may be available in supported employment markets."],
          },
          {
            q: "How much does AI recruitment or workforce support cost?",
            a: [
              "Pricing depends on the roles, project scope, number of contributors and selected engagement model.",
            ],
          },
        ],
      },
    },
    {
      type: "split",
      tone: "white",
      details: [
        {
          icon: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
          title: "AI recruitment",
          text: "Engineers, researchers and specialist technical roles.",
        },
        {
          icon: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
          title: "Expert contributors",
          text: "Evaluation, human feedback and data-quality teams.",
        },
      ],
      title: "Tell us what you’re building",
      lead: [
        "We’ll help you find the AI engineers, researchers or expert contributors for your next project.",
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
                name: "role",
                label: "Role you’re hiring for",
                kind: "text",
                placeholder: "e.g. Senior ML Engineer",
                required: true,
              },
            ],
            [
              {
                name: "budget",
                label: "Budget range",
                kind: "select",
                required: true,
                options: [
                  "Under $2,000",
                  "$2,000–$10,000",
                  "$10,000–$50,000",
                  "$50,000+",
                  "Not sure yet",
                ],
              },
            ],
            [
              {
                name: "msg",
                label: "How can we help?",
                kind: "textarea",
                optional: true,
                placeholder: "Tell us a little about what you need…",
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
          submit: "Request an AI Workforce Proposal",
          success: {
            title: "Thank you, we’ve got it",
            text: "A member of our team will be in touch within one business day.",
          },
        },
      },
      id: "apply",
    },
    {
      type: "cta",
      title: "Great AI needs great people",
      lead: [
        "Tell us what you're building and we'll help you find the experts — or showcase your own expertise and explore research, engineering and evaluation opportunities.",
      ],
      actions: [
        {
          label: "Hire AI Talent",
          href: "/cavaliers-ai",
          variant: "yellow",
        },
        {
          label: "Join as an AI Expert",
          href: "/join-as-talent",
          variant: "ghost",
        },
      ],
    },
  ],
};
