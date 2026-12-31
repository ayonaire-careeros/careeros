// Copy for /projects
export const projectsPage = {
  hero: {
    pill: "INDUSTRY PROJECTS",
    titleBefore: "Build end-to-end projects based on",
    titleMark: "real",
    titleAfter: "business problems",
    lead: "Get access to industry-grade projects, datasets, system architecture, technical resources and expert-led sessions to develop practical skills and build a professional portfolio.",
  },
  about: {
    eyebrow: "ABOUT OUR PROJECTS",
    title: "Projects built around the work you’ll do in your career",
    lead: "Our projects go beyond following tutorials. You’ll work with business requirements, make technical decisions, develop working solutions and document the results.",
    items: [
      {
        num: "01",
        title: "Real business problems",
        body: "Work with practical scenarios, industry challenges and business requirements that reflect how problems are approached professionally.",
      },
      {
        num: "02",
        title: "End-to-end development",
        body: "Take projects through planning, implementation, testing, documentation and deployment where applicable.",
      },
      {
        num: "03",
        title: "Industry tools & workflows",
        body: "Use tools, frameworks and technical practices relevant to your chosen field.",
      },
      {
        num: "04",
        title: "Professional deliverables",
        body: "Produce working solutions, GitHub repositories, technical documentation and project case studies.",
      },
    ],
  },
  catalogue: {
    eyebrow: "PROJECT CATALOGUE",
    title: "Find a project that matches your skills and interests",
    lead: "Browse industry-focused projects by learning area, technical specialisation, difficulty level and tools.",
    categories: ["Artificial Intelligence", "Data", "Engineering"],
    groups: [
      {
        name: "Artificial Intelligence",
        specs: [
          "AI Engineering",
          "Machine Learning",
          "Deep Learning",
          "Generative AI",
          "LLM Engineering",
          "Agentic AI",
          "MLOps",
          "Computer Vision",
          "NLP",
        ],
      },
      {
        name: "Data",
        specs: ["Data Analytics", "Business Intelligence", "Data Science", "Data Engineering"],
      },
      {
        name: "Engineering",
        specs: [
          "Software Engineering",
          "Frontend Development",
          "Backend Development",
          "Full-Stack Development",
          "Cloud Computing",
          "DevOps",
          "Cybersecurity",
        ],
      },
    ],
    levels: ["Beginner", "Intermediate", "Advanced"],
    tech: [
      "Python",
      "SQL",
      "Power BI",
      "Excel",
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "React",
      "Next.js",
      "Docker",
      "AWS",
      "Azure",
      "PostgreSQL",
      "MongoDB",
      "GitHub",
    ],
    note: "Example projects shown. Each project page opens with its full brief.",
  },
  featured: {
    eyebrow: "FEATURED PROJECT",
    title: "A closer look at how an industry project comes together",
    lead: "Explore a selected project, the business problem behind it, the technical decisions involved and the work required to deliver a complete solution.",
    slug: "enterprise-document-intelligence",
    rows: [
      {
        label: "Project Title",
        value: "Enterprise Document Intelligence System",
      },
      {
        label: "Industry & Business Problem",
        value:
          "Legal and finance teams lose hours searching contracts, policies and reports. They need answers they can trust, with the source passage attached.",
      },
      {
        label: "What You’ll Build",
        value:
          "A document-intelligence system that ingests business documents, indexes them with permissions and answers questions with citations.",
      },
      {
        label: "Tools & Technologies",
        value: "Python · LangChain · FastAPI · PostgreSQL · AWS · Vector database",
      },
      {
        label: "Project Deliverables",
        value:
          "Working application, GitHub repository, architecture diagram, technical documentation and a project case study.",
      },
      {
        label: "Difficulty Level",
        value: "Intermediate",
      },
    ],
    nodes: [
      {
        step: "01",
        name: "Documents",
        key: false,
      },
      {
        step: "02",
        name: "Parser + chunker",
        key: false,
      },
      {
        step: "03",
        name: "Embeddings",
        key: false,
      },
      {
        step: "04",
        name: "Vector DB",
        key: true,
      },
      {
        step: "05",
        name: "RAG API",
        key: false,
      },
    ],
    code: '<b>docs</b> = load_pdfs("contracts/")\nindex.add(embed(chunks))\n→ answer + <b>[source p.4]</b>',
    tools: ["Python", "LangChain", "FastAPI", "PostgreSQL", "AWS"],
  },
  how: {
    eyebrow: "HOW PROJECTS WORK",
    title: "From understanding the problem to presenting your solution",
    lead: "Our project approach introduces the technical and professional activities involved in delivering real work.",
    items: [
      {
        num: "01",
        title: "Understand the problem",
        body: "Review the business scenario, project objectives, technical requirements and expected outcomes.",
      },
      {
        num: "02",
        title: "Plan your approach",
        body: "Identify the tools, technologies, methods and technical decisions required to develop your solution.",
      },
      {
        num: "03",
        title: "Build the solution",
        body: "Implement your approach, solve technical challenges and develop the required project components.",
      },
      {
        num: "04",
        title: "Test & improve",
        body: "Evaluate your solution, identify issues, make improvements and confirm that it meets the project requirements.",
      },
      {
        num: "05",
        title: "Document your work",
        body: "Create technical documentation, GitHub repositories and case studies explaining your process and results.",
      },
      {
        num: "06",
        title: "Present & defend",
        body: "Demonstrate your solution, explain your decisions and answer questions about the work you’ve completed.",
      },
    ],
  },
  show: {
    eyebrow: "WHAT YOU’LL HAVE TO SHOW",
    title: "Your projects should speak for your technical skills",
    lead: "A completed project should give you more than a working application or dashboard. It should provide evidence of how you approach problems and deliver solutions.",
    items: [
      {
        num: "01",
        title: "Working projects",
        body: "Build functional applications, analytical solutions, technical systems and other practical deliverables.",
      },
      {
        num: "02",
        title: "GitHub repositories",
        body: "Organise your code, document your development process and maintain repositories that others can review.",
      },
      {
        num: "03",
        title: "Project case studies",
        body: "Explain the business problem, your technical approach, implementation decisions and results.",
      },
      {
        num: "04",
        title: "Live demonstrations",
        body: "Showcase deployed applications, dashboards, APIs and working solutions where applicable.",
      },
      {
        num: "05",
        title: "Technical documentation",
        body: "Prepare clear documentation covering your architecture, development process, tools and implementation.",
      },
      {
        num: "06",
        title: "Project presentation & defence",
        body: "Develop the confidence to explain your projects, justify technical decisions and respond to questions from reviewers and hiring managers.",
      },
    ],
  },
  live: {
    eyebrow: "LIVE PROJECT SESSIONS",
    title: "Work through projects with experienced industry practitioners",
    lead: "Premium members join scheduled live sessions with subject matter experts who explain project requirements, demonstrate technical approaches and discuss practical implementation challenges.",
    items: [
      {
        num: "01",
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
        title: "Project walkthroughs",
        body: "Understand project requirements, business objectives, technical scope and expected deliverables.",
      },
      {
        num: "02",
        icon: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
        title: "System architecture & design",
        body: "Explore system components, architecture decisions, data flows and technical design approaches.",
      },
      {
        num: "03",
        icon: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
        title: "Live implementation",
        body: "Follow practical demonstrations of how different project components are developed, tested and integrated.",
      },
      {
        num: "04",
        icon: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
        title: "Technical Q&A",
        body: "Ask questions, discuss implementation challenges and learn from different problem-solving approaches.",
      },
    ],
  },
  plans: {
    eyebrow: "MEMBERSHIP PLANS",
    title: "Choose the membership that works for you",
    lead: "Access industry projects, technical resources and portfolio-building materials with either plan. Premium also includes live sessions with subject matter experts.",
    saveBadge: "Save up to ₦60,000",
    list: [
      {
        premium: false,
        badge: "",
        tier: "01 — BASIC MEMBERSHIP",
        title: "Self-paced industry projects",
        monthly: "₦20,000",
        yearly: "₦200,000",
        monthlyNote: "or ₦200,000 / year",
        yearlyNote: "Save ₦40,000 with annual billing.",
        cta: "Get Basic Membership",
        includesTitle: "What’s Included",
        includes: [
          "Access to industry project catalogue",
          "AI, Data and Engineering projects",
          "Beginner, intermediate and advanced projects",
          "Real-world business problem statements",
          "Project briefs and objectives",
          "Functional and technical requirements",
          "Project datasets and supporting files",
          "System architecture and design diagrams",
          "Data flow diagrams and technical specifications",
          "Recommended tools and technology stacks",
          "Project development milestones",
          "Implementation guidance and technical references",
          "Testing and evaluation requirements",
          "GitHub repository guidance",
          "Technical documentation templates",
          "Project case study templates",
          "Professional portfolio development resources",
          "Self-paced project access",
        ],
        excluded: "Live expert-led sessions are not included.",
      },
      {
        premium: true,
        badge: "LIVE EXPERT GUIDANCE",
        tier: "02 — PREMIUM MEMBERSHIP",
        title: "Industry projects with live expert guidance",
        monthly: "₦30,000",
        yearly: "₦300,000",
        monthlyNote: "or ₦300,000 / year",
        yearlyNote: "Save ₦60,000 with annual billing.",
        cta: "Get Premium Membership",
        includesTitle: "Everything in Basic, Plus:",
        includes: [
          "Scheduled live sessions with subject matter experts",
          "Expert-led project walkthroughs",
          "Live system architecture and design discussions",
          "Technical implementation demonstrations",
          "Interactive technical Q&A",
          "Guidance on project requirements and deliverables",
          "Practical problem-solving sessions",
          "Discussions of industry workflows and best practices",
          "Selected project reviews and technical feedback",
          "Project presentation and defence guidance",
          "Expert insights on common technical challenges",
        ],
        excluded: "",
      },
    ],
    disclaimer:
      "Live sessions are scheduled subject to expert availability. Membership does not guarantee employment or internship placement.",
  },
  learners: {
    eyebrow: "LEARNER PROJECTS",
    title: "See the projects our learners are building",
    lead: "Explore selected work from Ayonaire learners across AI, Data and Engineering, including project demonstrations, technical documentation and GitHub repositories.",
    cards: [
      {
        background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
        area: "Artificial Intelligence",
      },
      {
        background: "linear-gradient(135deg,#1B3A5C,#2F6690)",
        area: "Data",
      },
      {
        background: "linear-gradient(135deg,#3D2B5C,#6A4C93)",
        area: "Engineering",
      },
    ],
    note: "Placeholder cards. Real learner names, photos, screenshots and links go here once supplied.",
  },
  experience: {
    eyebrow: "PROJECT EXPERIENCE AT AYONAIRE",
    title: "Projects are part of how we prepare you for work",
    lead: "Beyond individual technical assignments, our programmes introduce collaborative projects and practical activities that reflect professional responsibilities.",
    items: [
      {
        num: "01",
        title: "Projects throughout your programme",
        body: "Apply what you learn through module-based assignments, practical assessments and technical projects.",
      },
      {
        num: "02",
        title: "Group projects & collaboration",
        body: "Work with other learners, divide responsibilities, manage tasks and deliver projects as a team.",
      },
      {
        num: "03",
        title: "Business case studies",
        body: "Solve practical problems involving business requirements, datasets, system specifications and technical constraints.",
      },
      {
        num: "04",
        title: "Capstone projects",
        body: "Bring together your technical skills to develop, document and present a substantial final project.",
      },
      {
        num: "05",
        title: "Client meetings & job simulations",
        body: "Practise requirement discussions, project updates, stakeholder communication and professional delivery expectations.",
      },
      {
        num: "06",
        title: "Internships & client projects",
        body: "Eligible learners can gain supervised experience through available Caltrion Agency internships, contributing to real client work and participating in client meetings.",
      },
    ],
    disclaimer:
      "Internship placements and client-project participation depend on eligibility and availability. These academy programme activities are separate from the Industry Projects subscription unless expressly included.",
  },
  faq: {
    title: "Questions about Industry Projects membership",
    lead: "What to know before you choose a plan.",
    items: [
      {
        value: "q1",
        question: "What is Industry Projects by Ayonaire?",
        answer:
          "It’s a subscription-based platform offering industry-focused projects, datasets, system architecture, technical requirements and supporting learning resources.",
      },
      {
        value: "q2",
        question: "What’s the difference between Basic and Premium?",
        answer:
          "Basic provides self-paced access to project resources. Premium includes everything in Basic, plus scheduled live project sessions with subject matter experts.",
      },
      {
        value: "q3",
        question: "How much does membership cost?",
        answer:
          "Basic costs ₦20,000 monthly or ₦200,000 annually. Premium costs ₦30,000 monthly or ₦300,000 annually.",
      },
      {
        value: "q4",
        question: "Do I need to be an Ayonaire student to subscribe?",
        answer:
          "The membership is designed for people who want to practise technical skills and build industry-focused projects. Specific access requirements will be stated during registration.",
      },
      {
        value: "q5",
        question: "Can beginners work on the projects?",
        answer:
          "Yes. Projects are organised by difficulty level, so members can choose projects appropriate to their skills.",
      },
      {
        value: "q6",
        question: "Are datasets and system architecture provided?",
        answer:
          "Relevant projects include available datasets, technical requirements, system architecture and supporting resources.",
      },
      {
        value: "q7",
        question: "Who teaches the live sessions?",
        answer:
          "Live sessions are facilitated by invited subject matter experts and industry practitioners with experience in the relevant technical field.",
      },
      {
        value: "q8",
        question: "Can I ask questions during live sessions?",
        answer:
          "Yes. Premium sessions include opportunities to ask questions and discuss technical approaches and project challenges.",
      },
      {
        value: "q9",
        question: "Can I work on projects at my own pace?",
        answer: "Yes. Both plans provide self-paced access to the included project materials.",
      },
      {
        value: "q10",
        question: "Can I add completed projects to my portfolio?",
        answer:
          "Yes. You can document your completed work through GitHub, technical case studies and project demonstrations, subject to applicable usage and confidentiality restrictions.",
      },
      {
        value: "q11",
        question: "Are internships included in the subscription?",
        answer:
          "No. Internships through Caltrion Agency are separate opportunities subject to eligibility and availability.",
      },
      {
        value: "q12",
        question: "Does membership guarantee employment?",
        answer:
          "No. Membership helps you develop practical skills and demonstrate your work. Employment decisions remain with employers.",
      },
    ],
  },
  final: {
    title: "Start building projects worth putting in your portfolio",
    lead: "Explore industry projects, datasets, architecture resources and practical challenges, with live expert guidance available through Premium membership.",
  },
};

export type ProjectsPageContent = typeof projectsPage;
