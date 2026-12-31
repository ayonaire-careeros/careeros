export type AccountType = "talent" | "org";

// Copy and options for the three-step sign-up on /get-started
export const registration = {
  step1: {
    title: "How will you use Cavaliers OS?",
    lead: "Choose the account type that best describes your needs.",
    accounts: [
      {
        value: "talent" as AccountType,
        title: "Talent / Professional",
        text: "Grow your career, find jobs, access internships, discover freelance opportunities and build your professional profile.",
      },
      {
        value: "org" as AccountType,
        title: "Employer / Organisation",
        text: "Attract, hire, employ, outsource and manage talent and workforce operations.",
      },
    ],
    invite: {
      title: "Joining your organisation?",
      text: "Employees, managers, recruiters and HR admins don’t register here. Your organisation will send you an email invitation. Open the link in that email to join your organisation’s workspace.",
    },
  },
  step2: {
    lead: "Choose as many as you like. You can change this later.",
    talent: {
      title: "What would you like to achieve with Cavaliers OS?",
      goals: [
        "Find a job",
        "Find internship opportunities",
        "Find freelance projects and clients",
        "Grow my career",
        "Build my professional portfolio",
        "Access AI career support tools",
        "Prepare for job interviews",
      ],
    },
    org: {
      title: "What would your organisation like to achieve with Cavaliers OS?",
      goals: [
        "Attract and recruit talent",
        "Advertise job opportunities",
        "Hire freelancers and contractors",
        "Manage employees and HR operations",
        "Manage projects and performance",
        "Manage payroll and compensation",
        "Employ talent internationally",
        "Outsource workforce and business operations",
      ],
    },
  },
  step3: {
    title: "Create your account",
    talentLead:
      "One account for your career, opportunities and any organisation workspaces you join later.",
    orgLead:
      "You’ll become the Organisation Owner, subject to organisation verification and approval. You can invite your team once your workspace is set up.",
  },
  done: {
    title: "Your account is ready",
    text: "Check your inbox to verify your email address.",
  },
  float: { label: "Two ways in", value: "Talent or Organisation" },
};
