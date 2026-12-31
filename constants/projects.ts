import type { Project } from "@/types/project";

// The industry-ready projects
export const projects: Project[] = [
  {
    slug: "ai-customer-support-agent",
    related: [
      "enterprise-document-intelligence",
      "multi-agent-business-automation",
      "predictive-analytics-platform",
    ],
    title: "AI customer support agent",
    summary: "Build an intelligent customer support workflow.",
    lead: "Design a tool-using AI agent with knowledge retrieval, response generation and human escalation. You’ll build the complete workflow, from ingesting help-centre content to routing hard cases to a person, and deploy it behind a production-style API.",
    area: "Artificial Intelligence",
    spec: "Agentic AI",
    level: "Intermediate",
    industry: "Customer service",
    tags: ["Artificial Intelligence", "Agentic AI", "Intermediate"],
    tools: ["Python", "LangChain", "LangGraph", "FastAPI", "Docker"],
    meta: [
      {
        icon: "icd4dbc",
        text: "18 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Customer service",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "INTERMEDIATE",
      title: "AI Customer Support Agent",
      flow: ["Customer message", "Intent router", "Retriever + tools"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Designing agent workflows with state, tools and guardrails",
          "Building retrieval over a support knowledge base",
          "Implementing tool calling for order and account lookups",
          "Adding human-in-the-loop escalation and approval steps",
          "Evaluating response quality with test sets and rubrics",
          "Serving the agent through FastAPI and containerising it",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Customer message",
            key: false,
          },
          {
            step: "Step 2",
            name: "Intent router",
            key: false,
          },
          {
            step: "Step 3",
            name: "Retriever + tools",
            key: true,
          },
          {
            step: "Step 4",
            name: "LLM response",
            key: false,
          },
          {
            step: "Step 5",
            name: "Escalation / reply",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the AI Customer Support Agent.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A LangGraph agent that classifies, answers and escalates support tickets",
          "A retrieval pipeline over help-centre articles with citations",
          "Tools for order status, refunds within policy and account updates",
          "An escalation queue that hands conversations to a human with full context",
          "A FastAPI service with tracing, ready to deploy with Docker",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "AN",
      name: "Adaeze Nwosu",
      role: "Senior ML Engineer",
      experience: "7+ YEARS EXP",
    },
    code: '**agent** = graph.compile()\nagent.invoke({"msg": ticket})\n→ route: **refund_tool**',
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "Customer service",
      },
      {
        label: "Lessons",
        value: "18",
      },
    ],
  },
  {
    slug: "cicd-cloud-deployment",
    related: ["job-board-platform", "security-log-monitoring"],
    title: "CI/CD pipeline & cloud deployment",
    summary: "Automate testing and deployment for a SaaS application.",
    lead: "Take an existing web application from manual deployment to an automated pipeline: tests on every change, Docker images, infrastructure as code and zero-downtime releases to the cloud, with monitoring and alerts.",
    area: "Engineering",
    spec: "DevOps",
    level: "Intermediate",
    industry: "SaaS",
    tags: ["Engineering", "DevOps", "Intermediate"],
    tools: ["Docker", "GitHub", "AWS", "Azure"],
    meta: [
      {
        icon: "icd4dbc",
        text: "16 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: SaaS",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#3D2B5C,#6A4C93)",
      level: "INTERMEDIATE",
      title: "CI/CD Pipeline & Cloud Deployment",
      flow: ["Git push", "CI tests", "Docker build"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Containerising an application with Docker",
          "Writing CI workflows that test every pull request",
          "Managing secrets and environments safely",
          "Provisioning cloud infrastructure as code",
          "Releasing with rolling or blue-green deployments",
          "Setting up logs, metrics and alerts",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Git push",
            key: false,
          },
          {
            step: "Step 2",
            name: "CI tests",
            key: false,
          },
          {
            step: "Step 3",
            name: "Docker build",
            key: true,
          },
          {
            step: "Step 4",
            name: "Registry",
            key: false,
          },
          {
            step: "Step 5",
            name: "Cloud deploy",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the CI/CD Pipeline & Cloud Deployment.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "Dockerfiles and a local development setup",
          "A CI workflow with tests and quality checks",
          "Infrastructure defined as code for staging and production",
          "An automated deployment pipeline",
          "Monitoring dashboards and alert rules",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Docker",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "LD",
      name: "Lerato Dlamini",
      role: "MLOps Lead",
      experience: "8+ YEARS EXP",
    },
    code: "on: **push**\njobs: test → build → deploy\n→ status: **passing** · 4m 12s",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "SaaS",
      },
      {
        label: "Lessons",
        value: "16",
      },
    ],
  },
  {
    slug: "cloud-recommendation-system",
    related: [
      "ai-customer-support-agent",
      "enterprise-document-intelligence",
      "multi-agent-business-automation",
    ],
    title: "Cloud-deployed recommendation system",
    summary: "Build personalised product recommendations.",
    lead: "Develop a recommendation pipeline, prediction service and production-style deployment workflow. Train collaborative and content-based models, then serve personalised results from the cloud with monitoring in place.",
    area: "Artificial Intelligence",
    spec: "MLOps",
    level: "Advanced",
    industry: "E-commerce",
    tags: ["Artificial Intelligence", "MLOps", "Advanced"],
    tools: ["Python", "Scikit-learn", "Docker", "AWS", "Azure"],
    meta: [
      {
        icon: "icd4dbc",
        text: "19 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: E-commerce",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "ADVANCED",
      title: "Cloud-Deployed Recommendation System",
      flow: ["Events & catalogue", "Feature pipeline", "Recommender models"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Modelling user behaviour from interaction data",
          "Building collaborative and content-based recommenders",
          "Evaluating recommendations with ranking metrics",
          "Designing a low-latency prediction service",
          "Deploying to AWS, Azure or Google Cloud",
          "Monitoring quality and retraining on new data",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Events & catalogue",
            key: false,
          },
          {
            step: "Step 2",
            name: "Feature pipeline",
            key: false,
          },
          {
            step: "Step 3",
            name: "Recommender models",
            key: true,
          },
          {
            step: "Step 4",
            name: "Serving API",
            key: false,
          },
          {
            step: "Step 5",
            name: "Cloud monitoring",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Cloud-Deployed Recommendation System.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A feature pipeline from product and interaction data",
          "Hybrid recommendation models with offline evaluation",
          "A recommendation API with caching",
          "A cloud deployment with infrastructure as code",
          "Scheduled retraining and performance monitoring",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has shipped a project in this area before",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "LD",
      name: "Lerato Dlamini",
      role: "MLOps Lead",
      experience: "8+ YEARS EXP",
    },
    code: "recs = **recommend**(user_id)\n→ top_k=10 · p95 38ms\n→ deployed: **aws**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Advanced",
      },
      {
        label: "Industry",
        value: "E-commerce",
      },
      {
        label: "Lessons",
        value: "19",
      },
    ],
  },
  {
    slug: "computer-vision-inspection",
    related: [
      "ai-customer-support-agent",
      "enterprise-document-intelligence",
      "multi-agent-business-automation",
    ],
    title: "Computer vision inspection system",
    summary: "Build a visual quality-monitoring application.",
    lead: "Develop image-processing models, inference services and an interactive monitoring interface. Detect defects on product images, serve predictions in real time and give operators a dashboard to review results.",
    area: "Artificial Intelligence",
    spec: "Computer Vision",
    level: "Intermediate",
    industry: "Manufacturing",
    tags: ["Artificial Intelligence", "Computer Vision", "Intermediate"],
    tools: ["Python", "PyTorch", "FastAPI", "Docker"],
    meta: [
      {
        icon: "icd4dbc",
        text: "17 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Manufacturing",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "INTERMEDIATE",
      title: "Computer Vision Inspection System",
      flow: ["Camera / images", "Pre-processing", "Detection model"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Preparing and augmenting image datasets",
          "Training detection and classification models in PyTorch",
          "Evaluating models with precision, recall and confusion matrices",
          "Optimising models for fast inference",
          "Serving predictions through an API",
          "Building a monitoring interface for operators",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Camera / images",
            key: false,
          },
          {
            step: "Step 2",
            name: "Pre-processing",
            key: false,
          },
          {
            step: "Step 3",
            name: "Detection model",
            key: true,
          },
          {
            step: "Step 4",
            name: "Inference API",
            key: false,
          },
          {
            step: "Step 5",
            name: "Monitoring UI",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Computer Vision Inspection System.",
        phoneWidth: 301,
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A defect-detection model trained on labelled product images",
          "An inference service that scores images in real time",
          "A review dashboard showing detections and confidence",
          "Alerts when defect rates cross a threshold",
          "A Docker setup ready for cloud or edge deployment",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "KM",
      name: "Kwame Mensah",
      role: "AI Engineer",
      experience: "6+ YEARS EXP",
    },
    code: "img = camera.**frame()**\npred = model(img)\n→ defect: **0.94**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "Manufacturing",
      },
      {
        label: "Lessons",
        value: "17",
      },
    ],
  },
  {
    slug: "customer-churn-analytics",
    related: ["retail-sales-bi-dashboard", "fintech-data-pipeline"],
    title: "Customer churn prediction & insights",
    summary: "Predict which customers are likely to leave, and why.",
    lead: "Analyse subscriber usage and billing data for a telecoms provider, build a model that predicts churn, and explain the main drivers so the retention team knows which customers to contact first.",
    area: "Data",
    spec: "Data Science",
    level: "Intermediate",
    industry: "Telecoms",
    tags: ["Data", "Data Science", "Intermediate"],
    tools: ["Python", "SQL", "Scikit-learn", "GitHub"],
    meta: [
      {
        icon: "icd4dbc",
        text: "15 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Telecoms",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#1B3A5C,#2F6690)",
      level: "INTERMEDIATE",
      title: "Customer Churn Prediction & Insights",
      flow: ["Usage & billing data", "Feature pipeline", "Churn model"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Framing a churn problem and choosing the right metric",
          "Exploratory analysis of usage, billing and support data",
          "Feature engineering for customer behaviour",
          "Training and comparing classification models",
          "Explaining predictions with feature importance and SHAP",
          "Turning model output into a retention action list",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Usage & billing data",
            key: false,
          },
          {
            step: "Step 2",
            name: "Feature pipeline",
            key: false,
          },
          {
            step: "Step 3",
            name: "Churn model",
            key: true,
          },
          {
            step: "Step 4",
            name: "Explanations",
            key: false,
          },
          {
            step: "Step 5",
            name: "Retention list",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Customer Churn Prediction & Insights.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "An exploratory analysis notebook with clear findings",
          "A churn model with documented evaluation",
          "A ranked list of at-risk customers with reasons",
          "A simple dashboard for the retention team",
          "A GitHub repository with a project case study",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "KM",
      name: "Kwame Mensah",
      role: "AI Engineer",
      experience: "6+ YEARS EXP",
    },
    code: "model.fit(X_train, y_train)\nroc_auc = **0.87**\n→ top driver: **failed payments**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "Telecoms",
      },
      {
        label: "Lessons",
        value: "15",
      },
    ],
  },
  {
    slug: "enterprise-document-intelligence",
    related: [
      "ai-customer-support-agent",
      "multi-agent-business-automation",
      "predictive-analytics-platform",
    ],
    title: "Enterprise document intelligence system",
    summary: "Turn business documents into searchable knowledge.",
    lead: "Build a document-processing and retrieval system with citations and access controls. Ingest PDFs and office files, chunk and embed them, and answer questions that point back to the exact source passage.",
    area: "Artificial Intelligence",
    spec: "LLM Engineering",
    level: "Intermediate",
    industry: "Legal & finance",
    tags: ["Artificial Intelligence", "LLM Engineering", "Intermediate"],
    tools: ["Python", "LangChain", "FastAPI", "PostgreSQL", "AWS"],
    meta: [
      {
        icon: "icd4dbc",
        text: "16 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Legal & finance",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "INTERMEDIATE",
      title: "Enterprise Document Intelligence System",
      flow: ["Documents", "Parser + chunker", "Embeddings"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Parsing and chunking PDFs, spreadsheets and office documents",
          "Choosing embedding models and vector database settings",
          "Building retrieval with re-ranking and source citations",
          "Applying role-based access control to search results",
          "Measuring retrieval quality and answer faithfulness",
          "Exposing search and Q&A through a documented API",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Documents",
            key: false,
          },
          {
            step: "Step 2",
            name: "Parser + chunker",
            key: false,
          },
          {
            step: "Step 3",
            name: "Embeddings",
            key: true,
          },
          {
            step: "Step 4",
            name: "Vector DB",
            key: false,
          },
          {
            step: "Step 5",
            name: "RAG API",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Enterprise Document Intelligence System.",
        phoneWidth: 319,
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "An ingestion pipeline for mixed business documents",
          "A vector index with metadata filters and permissions",
          "A question-answering API that cites its sources",
          "A simple web interface for search and chat over documents",
          "An evaluation set to track retrieval accuracy over time",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "AN",
      name: "Adaeze Nwosu",
      role: "Senior ML Engineer",
      experience: "7+ YEARS EXP",
    },
    code: '**docs** = load_pdfs("contracts/")\nindex.add(embed(chunks))\n→ answer + **[source p.4]**',
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "Legal & finance",
      },
      {
        label: "Lessons",
        value: "16",
      },
    ],
  },
  {
    slug: "fintech-data-pipeline",
    related: ["retail-sales-bi-dashboard", "customer-churn-analytics"],
    title: "Fintech transactions data pipeline",
    summary: "Move millions of transactions into a reliable analytics warehouse.",
    lead: "Design a batch and incremental pipeline that ingests payment transactions, validates them, stores them in a warehouse and keeps reporting tables fresh, with tests, monitoring and documentation a data team could take over.",
    area: "Data",
    spec: "Data Engineering",
    level: "Advanced",
    industry: "Fintech",
    tags: ["Data", "Data Engineering", "Advanced"],
    tools: ["Python", "SQL", "PostgreSQL", "Docker", "AWS"],
    meta: [
      {
        icon: "icd4dbc",
        text: "18 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Fintech",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#1B3A5C,#2F6690)",
      level: "ADVANCED",
      title: "Fintech Transactions Data Pipeline",
      flow: ["Transactions API", "Ingestion", "Validation"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Designing raw, staging and reporting data layers",
          "Writing incremental loads that are safe to re-run",
          "Validating data quality with automated checks",
          "Scheduling and orchestrating pipeline jobs",
          "Containerising the pipeline with Docker",
          "Deploying and monitoring the pipeline on AWS",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Transactions API",
            key: false,
          },
          {
            step: "Step 2",
            name: "Ingestion",
            key: false,
          },
          {
            step: "Step 3",
            name: "Validation",
            key: true,
          },
          {
            step: "Step 4",
            name: "Warehouse",
            key: false,
          },
          {
            step: "Step 5",
            name: "Reporting tables",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Fintech Transactions Data Pipeline.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "An ingestion job for transaction files and an API source",
          "Data-quality checks that stop bad data reaching reports",
          "A PostgreSQL warehouse with reporting tables",
          "A scheduled, containerised pipeline on AWS",
          "Runbook and architecture documentation",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has shipped a project in this area before",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "KM",
      name: "Kwame Mensah",
      role: "AI Engineer",
      experience: "6+ YEARS EXP",
    },
    code: "load_incremental(**since**=last_run)\nchecks: 14 passed · 0 failed\n→ rows loaded: **1,204,551**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Advanced",
      },
      {
        label: "Industry",
        value: "Fintech",
      },
      {
        label: "Lessons",
        value: "18",
      },
    ],
  },
  {
    slug: "job-board-platform",
    related: ["cicd-cloud-deployment", "security-log-monitoring"],
    title: "Full-stack job board platform",
    summary: "Build a job board with employer and candidate accounts.",
    lead: "Develop a full-stack job board where employers post roles and candidates search, save and apply. You’ll design the database, build a FastAPI backend and a Next.js frontend, add authentication and deploy the application.",
    area: "Engineering",
    spec: "Full-Stack Development",
    level: "Intermediate",
    industry: "HR tech",
    tags: ["Engineering", "Full-Stack Development", "Intermediate"],
    tools: ["React", "Next.js", "FastAPI", "PostgreSQL", "Docker"],
    meta: [
      {
        icon: "icd4dbc",
        text: "20 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: HR tech",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#3D2B5C,#6A4C93)",
      level: "INTERMEDIATE",
      title: "Full-Stack Job Board Platform",
      flow: ["Next.js frontend", "FastAPI backend", "Auth service"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Designing a relational schema for jobs, companies and applications",
          "Building a REST API with authentication and roles",
          "Creating search and filtering that stays fast",
          "Building responsive pages with React and Next.js",
          "Writing automated tests for API and UI",
          "Deploying frontend and backend with Docker",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Next.js frontend",
            key: false,
          },
          {
            step: "Step 2",
            name: "FastAPI backend",
            key: false,
          },
          {
            step: "Step 3",
            name: "Auth service",
            key: true,
          },
          {
            step: "Step 4",
            name: "PostgreSQL",
            key: false,
          },
          {
            step: "Step 5",
            name: "Cloud deploy",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Full-Stack Job Board Platform.",
        phoneWidth: 322,
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "Employer and candidate accounts with secure sign-in",
          "Job posting, search, filters and saved jobs",
          "An application flow with status tracking",
          "An admin view for reviewing listings",
          "A deployed application with documentation",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of React",
        "Able to use Git and GitHub",
        "Has completed at least one small project in this area",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "LD",
      name: "Lerato Dlamini",
      role: "MLOps Lead",
      experience: "8+ YEARS EXP",
    },
    code: "GET /jobs?**q**=react&loc=lagos\n→ 200 OK · 38 results\n→ p95 **120ms**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Intermediate",
      },
      {
        label: "Industry",
        value: "HR tech",
      },
      {
        label: "Lessons",
        value: "20",
      },
    ],
  },
  {
    slug: "multi-agent-business-automation",
    related: [
      "ai-customer-support-agent",
      "enterprise-document-intelligence",
      "predictive-analytics-platform",
    ],
    title: "Multi-agent business automation",
    summary: "Build AI agents that coordinate complex tasks.",
    lead: "Design multi-agent workflows with tools, state management, approvals and error handling. Agents split work between research, drafting and review, while a supervisor keeps the process on track and asks for approval when it matters.",
    area: "Artificial Intelligence",
    spec: "Agentic AI",
    level: "Advanced",
    industry: "Operations",
    tags: ["Artificial Intelligence", "Agentic AI", "Advanced"],
    tools: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "Docker"],
    meta: [
      {
        icon: "icd4dbc",
        text: "22 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Operations",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "ADVANCED",
      title: "Multi-Agent Business Automation",
      flow: ["Task request", "Supervisor agent", "Worker agents"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Designing supervisor and worker agent patterns",
          "Managing shared state and memory across agents",
          "Connecting agents to business tools and APIs",
          "Adding approval checkpoints and human review",
          "Handling failures, retries and timeouts safely",
          "Tracing and evaluating multi-step agent runs",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Task request",
            key: false,
          },
          {
            step: "Step 2",
            name: "Supervisor agent",
            key: false,
          },
          {
            step: "Step 3",
            name: "Worker agents",
            key: true,
          },
          {
            step: "Step 4",
            name: "Tools & APIs",
            key: false,
          },
          {
            step: "Step 5",
            name: "Approval → action",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Multi-Agent Business Automation.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A supervisor agent that plans and delegates business tasks",
          "Specialist agents for research, drafting and quality review",
          "Tool integrations for email, spreadsheets and a CRM",
          "Approval steps before any external action is taken",
          "A dashboard that shows each run, its steps and its outcome",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has shipped a project in this area before",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "AN",
      name: "Adaeze Nwosu",
      role: "Senior ML Engineer",
      experience: "7+ YEARS EXP",
    },
    code: "supervisor.**plan**(task)\n→ research · draft · review\n→ **await approval**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Advanced",
      },
      {
        label: "Industry",
        value: "Operations",
      },
      {
        label: "Lessons",
        value: "22",
      },
    ],
  },
  {
    slug: "predictive-analytics-platform",
    related: [
      "ai-customer-support-agent",
      "enterprise-document-intelligence",
      "multi-agent-business-automation",
    ],
    title: "End-to-end predictive analytics platform",
    summary: "Build a machine learning system from data to deployment.",
    lead: "Develop training pipelines, model evaluation, prediction APIs and monitoring workflows. This project takes you through the full data science lifecycle, from exploratory analysis to a model running in the cloud.",
    area: "Artificial Intelligence",
    spec: "Machine Learning",
    level: "Beginner",
    industry: "Retail",
    tags: ["Artificial Intelligence", "Machine Learning", "Beginner"],
    tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "GitHub"],
    meta: [
      {
        icon: "icd4dbc",
        text: "20 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Retail",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#0B5224,#1F7A3E)",
      level: "BEGINNER",
      title: "End-to-End Predictive Analytics Platform",
      flow: ["Raw data", "Validation", "Training pipeline"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Mastering the project lifecycle from EDA to deployment",
          "Building data ingestion, validation and transformation pipelines",
          "Training, tuning and comparing machine learning models",
          "Tracking experiments and registering models with MLflow",
          "Setting up CI/CD for automated model deployment",
          "Detecting data drift to keep the model accurate over time",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Raw data",
            key: false,
          },
          {
            step: "Step 2",
            name: "Validation",
            key: false,
          },
          {
            step: "Step 3",
            name: "Training pipeline",
            key: true,
          },
          {
            step: "Step 4",
            name: "Model registry",
            key: false,
          },
          {
            step: "Step 5",
            name: "Prediction API",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption:
          "High-level architecture overview of the End-to-End Predictive Analytics Platform.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A modular training pipeline with ingestion, validation and transformation",
          "A prediction pipeline exposed through a FastAPI web app",
          "Experiment tracking and a model registry with MLflow",
          "Data drift reports that flag when retraining is needed",
          "An automated workflow that builds Docker images and deploys on push",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "No prior project experience needed",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "AN",
      name: "Adaeze Nwosu",
      role: "Senior ML Engineer",
      experience: "7+ YEARS EXP",
    },
    code: "**pipeline**.ingest().validate()\nmodel = train(X, y)\n→ **mlflow**.register(model)",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Beginner",
      },
      {
        label: "Industry",
        value: "Retail",
      },
      {
        label: "Lessons",
        value: "20",
      },
    ],
  },
  {
    slug: "retail-sales-bi-dashboard",
    related: ["customer-churn-analytics", "fintech-data-pipeline"],
    title: "Retail sales performance dashboard",
    summary: "Turn branch sales data into a weekly management dashboard.",
    lead: "Clean and model sales, inventory and customer data from several retail branches, then build an interactive Power BI dashboard that shows revenue trends, best-selling products and stock risks for weekly management meetings.",
    area: "Data",
    spec: "Business Intelligence",
    level: "Beginner",
    industry: "Retail",
    tags: ["Data", "Business Intelligence", "Beginner"],
    tools: ["Power BI", "SQL", "Excel"],
    meta: [
      {
        icon: "icd4dbc",
        text: "12 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Retail",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#1B3A5C,#2F6690)",
      level: "BEGINNER",
      title: "Retail Sales Performance Dashboard",
      flow: ["Branch spreadsheets", "SQL staging", "Data model"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Cleaning and combining data from several spreadsheets and a database",
          "Designing a star-schema data model for reporting",
          "Writing DAX measures for revenue, margin and growth",
          "Choosing the right chart for each business question",
          "Building drill-downs by branch, product and period",
          "Presenting findings to non-technical stakeholders",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "Branch spreadsheets",
            key: false,
          },
          {
            step: "Step 2",
            name: "SQL staging",
            key: false,
          },
          {
            step: "Step 3",
            name: "Data model",
            key: true,
          },
          {
            step: "Step 4",
            name: "DAX measures",
            key: false,
          },
          {
            step: "Step 5",
            name: "Power BI report",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Retail Sales Performance Dashboard.",
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A cleaned, documented sales dataset",
          "A star-schema model with product, branch and date tables",
          "An interactive Power BI dashboard with filters and drill-downs",
          "A stock-risk view that flags low inventory",
          "A two-page case study explaining the insights",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Power BI",
        "Able to use Git and GitHub",
        "No prior project experience needed",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "KM",
      name: "Kwame Mensah",
      role: "AI Engineer",
      experience: "6+ YEARS EXP",
    },
    code: "Revenue YoY % =\nDIVIDE([Revenue] - [Revenue LY],\n       [Revenue LY]) → **+12.4%**",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Beginner",
      },
      {
        label: "Industry",
        value: "Retail",
      },
      {
        label: "Lessons",
        value: "12",
      },
    ],
  },
  {
    slug: "security-log-monitoring",
    related: ["job-board-platform", "cicd-cloud-deployment"],
    title: "Security log monitoring & alerting",
    summary: "Detect suspicious activity from application and server logs.",
    lead: "Build a log monitoring system for a digital bank that collects application and server logs, detects suspicious sign-in and access patterns, raises alerts and gives analysts a dashboard to investigate incidents.",
    area: "Engineering",
    spec: "Cybersecurity",
    level: "Advanced",
    industry: "Banking",
    tags: ["Engineering", "Cybersecurity", "Advanced"],
    tools: ["Python", "Docker", "MongoDB", "AWS"],
    meta: [
      {
        icon: "icd4dbc",
        text: "17 lessons",
      },
      {
        icon: "ia1aaca",
        text: "Industry: Banking",
      },
      {
        icon: "i66f7a7",
        text: "Self-paced",
      },
    ],
    thumb: {
      background: "linear-gradient(135deg,#3D2B5C,#6A4C93)",
      level: "ADVANCED",
      title: "Security Log Monitoring & Alerting",
      flow: ["App & server logs", "Collector", "Detection rules"],
    },
    tabs: ["Overview", "Prerequisites", "Project Plan"],
    overview: [
      {
        kind: "list",
        title: "What you will learn",
        items: [
          "Collecting and normalising logs from several sources",
          "Writing detection rules for common attack patterns",
          "Scoring and prioritising alerts to reduce noise",
          "Building an investigation dashboard for analysts",
          "Documenting incidents and response steps",
          "Protecting sensitive data in logs",
        ],
      },
      {
        kind: "arch",
        title: "System architecture",
        nodes: [
          {
            step: "Step 1",
            name: "App & server logs",
            key: false,
          },
          {
            step: "Step 2",
            name: "Collector",
            key: false,
          },
          {
            step: "Step 3",
            name: "Detection rules",
            key: true,
          },
          {
            step: "Step 4",
            name: "Alerts",
            key: false,
          },
          {
            step: "Step 5",
            name: "Analyst dashboard",
            key: false,
          },
        ],
        ops: ["GitHub", "Documentation", "Case study", "Live demo"],
        caption: "High-level architecture overview of the Security Log Monitoring & Alerting.",
        phoneWidth: 306,
      },
      {
        kind: "list",
        title: "What you’ll build",
        items: [
          "A log collection and parsing service",
          "Detection rules for brute-force and unusual access",
          "An alerting workflow with severity levels",
          "An analyst dashboard with search and timelines",
          "An incident report template and case study",
        ],
      },
    ],
    prerequisites: {
      title: "Before you begin",
      items: [
        "Comfortable with the basics of Python",
        "Able to use Git and GitHub",
        "Has shipped a project in this area before",
        "A laptop and a free cloud or tool account where needed",
      ],
    },
    plan: {
      title: "Project plan",
      steps: [
        {
          num: "01",
          title: "Business problem & requirements",
          sessions: "1 sessions",
        },
        {
          num: "02",
          title: "Planning your approach",
          sessions: "1 sessions",
        },
        {
          num: "03",
          title: "Environment & repository setup",
          sessions: "1 sessions",
        },
        {
          num: "04",
          title: "Data or system preparation",
          sessions: "2 sessions",
        },
        {
          num: "05",
          title: "Core implementation",
          sessions: "2 sessions",
        },
        {
          num: "06",
          title: "Testing & improvement",
          sessions: "2 sessions",
        },
        {
          num: "07",
          title: "Deployment or delivery",
          sessions: "2 sessions",
        },
        {
          num: "08",
          title: "Documentation & case study",
          sessions: "2 sessions",
        },
        {
          num: "09",
          title: "Presentation & defence",
          sessions: "2 sessions",
        },
      ],
    },
    instructor: {
      initials: "LD",
      name: "Lerato Dlamini",
      role: "MLOps Lead",
      experience: "8+ YEARS EXP",
    },
    code: "rule: **failed_logins** > 10 / 5m\n→ alert: HIGH · user 4821\n→ ticket **INC-2041** opened",
    membership: {
      title: "Premium membership",
      text: "Industry projects with live expert guidance. Every published project, plus live sessions with subject matter experts.",
      price: "₦30,000",
      per: "/ month",
      cta: {
        label: "Start Project",
        href: "/projects#plans",
      },
      alt: {
        label: "Or Basic from ₦20,000 / month →",
        href: "/projects#plans",
      },
    },
    facts: [
      {
        label: "Access",
        value: "Mobile & Web",
      },
      {
        label: "Level",
        value: "Advanced",
      },
      {
        label: "Industry",
        value: "Banking",
      },
      {
        label: "Lessons",
        value: "17",
      },
    ],
  },
];
