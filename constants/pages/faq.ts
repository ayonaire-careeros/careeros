import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "faq",
  template: "employer-solution",
  title: "Frequently Asked Questions",
  description:
    "Answers about jobs, hiring, career services, freelancing, global employment and workforce management on Cavaliers OS.",
  blocks: [
    {
      type: "hero",
      variant: "center",
      crumbs: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Frequently Asked Questions",
        },
      ],
      eyebrow: "HELP & SUPPORT",
      title: "Questions? We've got answers",
      lead: "Find answers about jobs, hiring, career services, freelancing, global employment and workforce management.",
      actions: [
        {
          label: "Browse Questions",
          href: "#questions",
          variant: "green",
        },
        {
          label: "Contact Support",
          href: "/contact",
          variant: "outline",
        },
      ],
      chips: ["10 topics", "57 answers", "Employers", "Professionals", "Freelancers"],
    },
    {
      type: "faqHub",
      pad: { bottom: 64 },
      tone: "white",
      tabs: [
        {
          label: "All Questions",
          title: "All questions",
          count: "57 questions",
          items: [
            {
              q: "What is Cavaliers OS?",
              a: [
                "Cavaliers OS is a career, talent, hiring and workforce platform that helps professionals find opportunities and businesses recruit, employ and manage people.",
              ],
            },
            {
              q: "Who can use Cavaliers OS?",
              a: [
                "Job seekers, freelancers, professionals, startups, recruiters, HR teams and businesses of different sizes.",
              ],
            },
            {
              q: "Is Cavaliers OS only for recruitment?",
              a: [
                "No. Our solutions also cover career development, jobs, freelancing, outsourcing, global employment and workforce management.",
              ],
            },
            {
              q: "How do I create an account?",
              a: [
                "Choose the appropriate registration option for professionals, freelancers or employers and complete the required information.",
              ],
            },
            {
              q: "Does signing up mean my account is approved?",
              a: [
                "No. Registration and approval are separate. Some accounts may require verification before accessing specific services.",
              ],
            },
            {
              q: "Can I use more than one Cavaliers OS service?",
              a: [
                "Yes. You can access relevant products and services based on your account type, eligibility and selected plan.",
              ],
            },
            {
              q: "How do I find jobs on Cavaliers OS?",
              a: [
                "Visit the Job Marketplace to browse opportunities by role, industry, location and other available filters.",
              ],
            },
            {
              q: "Can I find remote and international jobs?",
              a: [
                "You can discover remote and international opportunities when employers publish them on the platform.",
              ],
            },
            {
              q: "How do I apply for a job?",
              a: [
                "Open a vacancy, review the requirements and follow the employer's application instructions.",
              ],
            },
            {
              q: "What is the AI Job Assistant & Job Search OS?",
              a: [
                "It's a career tool designed to help you discover relevant jobs, prepare applications and organise your job search.",
              ],
            },
            {
              q: "Can I track my job applications?",
              a: [
                "The Job Search OS is designed to help you organise applications, interview stages and follow-up activities.",
              ],
            },
            {
              q: "Does Cavaliers OS guarantee employment?",
              a: [
                "No. We provide tools, opportunities and career support, but employment decisions remain with hiring organisations.",
              ],
            },
            {
              q: "What are AI Career Support Agents?",
              a: [
                "AI-powered tools designed to help with résumés, LinkedIn, portfolios, interview preparation, career planning and freelancing.",
              ],
            },
            {
              q: "Can Cavaliers OS help improve my CV?",
              a: [
                "Yes. Our career services include résumé support through AI tools and available human-led services.",
              ],
            },
            {
              q: "Can you help optimise my LinkedIn profile?",
              a: [
                "Yes. Get support improving your professional headline, experience, skills and career positioning.",
              ],
            },
            {
              q: "Do you offer interview preparation?",
              a: [
                "Yes. Our career services include interview guidance, preparation tools and coaching options.",
              ],
            },
            {
              q: "What's the difference between AI and human career services?",
              a: [
                "AI agents provide self-service assistance. Human career services offer personalised reviews, consultations and coaching.",
              ],
            },
            {
              q: "Can I gain practical work experience?",
              a: [
                "Our opportunities ecosystem includes internships, industry-ready projects and practical experience initiatives, subject to availability and eligibility.",
              ],
            },
            {
              q: "What is the Talent & Freelancer Marketplace?",
              a: [
                "A marketplace designed for employers to discover professionals and for freelancers to access relevant work opportunities.",
              ],
            },
            {
              q: "How do I become a freelancer on Cavaliers OS?",
              a: [
                "Register as a freelancer, complete your professional profile and submit any required verification information.",
              ],
            },
            {
              q: "Can employers browse my profile?",
              a: [
                "Approved professional profiles may be discoverable by employers according to your account settings and marketplace rules.",
              ],
            },
            {
              q: "What kinds of freelance opportunities are available?",
              a: [
                "Opportunities may cover software, AI, data, design, marketing, business support and other professional services.",
              ],
            },
            {
              q: "What are Freelancer AI Career Agents?",
              a: [
                "AI tools designed to support freelancer profiles, proposals, portfolio development, client communication and career planning.",
              ],
            },
            {
              q: "Does Cavaliers OS guarantee freelance projects?",
              a: [
                "No. Project availability depends on employer demand, your skills, profile and engagement requirements.",
              ],
            },
            {
              q: "How can I hire talent through Cavaliers OS?",
              a: [
                "Create an employer account, browse the talent marketplace, post a vacancy or request recruitment assistance.",
              ],
            },
            {
              q: "Can I post jobs on Cavaliers OS?",
              a: [
                "Yes. The employer platform is designed for job advertising and applicant management, subject to account approval and service availability.",
              ],
            },
            {
              q: "Do you offer recruitment services?",
              a: [
                "Yes. Our Talent Search & Recruitment offering supports sourcing, screening, shortlisting and hiring coordination.",
              ],
            },
            {
              q: "Are candidates vetted?",
              a: [
                "Screening depends on the service and role. It may include profile reviews, skills assessments, portfolio evaluations and verification checks.",
              ],
            },
            {
              q: "Can I hire AI engineers and technical specialists?",
              a: [
                "Yes. We support recruitment across AI, machine learning, data, software development, cloud, DevOps and cybersecurity.",
              ],
            },
            {
              q: "Can I recruit an entire team?",
              a: [
                "Yes. Our recruitment services include multi-role hiring and dedicated team recruitment.",
              ],
            },
            {
              q: "How long does recruitment take?",
              a: [
                "Timelines vary by role, requirements and candidate availability. We discuss expectations after reviewing your hiring brief.",
              ],
            },
            {
              q: "What outsourcing services does Cavaliers OS offer?",
              a: [
                "Our offerings cover staff augmentation, managed teams, business process outsourcing and project-based services.",
              ],
            },
            {
              q: "What's the difference between outsourcing and recruitment?",
              a: [
                "Recruitment helps you hire people. Outsourcing involves engaging an external provider to deliver agreed work or manage a business function.",
              ],
            },
            {
              q: "Can I outsource software or AI development?",
              a: [
                "Technical outsourcing covers relevant AI, data and software projects, subject to scope and delivery capacity.",
              ],
            },
            {
              q: "Who manages an outsourced team?",
              a: [
                "It depends on the agreement. You may manage augmented staff directly or arrange managed team supervision.",
              ],
            },
            {
              q: "Can I increase my outsourced team later?",
              a: [
                "Team changes can be discussed according to your business needs and agreed contract terms.",
              ],
            },
            {
              q: "What is an Employer of Record?",
              a: [
                "An EOR is a provider that legally employs workers on another company's behalf, handling agreed employment obligations.",
              ],
            },
            {
              q: "Can I employ someone abroad without a local company?",
              a: [
                "An EOR arrangement may allow this in supported countries, subject to local employment requirements.",
              ],
            },
            {
              q: "Who manages employees hired through EOR?",
              a: [
                "Your business manages their day-to-day work. The EOR handles its agreed legal employment responsibilities.",
              ],
            },
            {
              q: "Does EOR include payroll and benefits?",
              a: [
                "EOR services typically cover payroll, statutory contributions, employment documentation and relevant benefits administration.",
              ],
            },
            {
              q: "Which countries does Cavaliers OS support?",
              a: [
                "Country availability depends on active operational arrangements. Contact our team to confirm the markets relevant to your hiring plans.",
              ],
            },
            {
              q: "What is the Cavaliers OS workforce management platform?",
              a: [
                "A suite of tools designed to help businesses organise employees, HR administration, work and performance.",
              ],
            },
            {
              q: "Can I manage employee attendance and leave?",
              a: [
                "The platform includes planned capabilities for attendance records, leave requests and approval workflows.",
              ],
            },
            {
              q: "Can I manage employee performance?",
              a: [
                "Performance management tools are designed to support goals, KPIs, reviews and employee development.",
              ],
            },
            {
              q: "Does Cavaliers OS support project and task management?",
              a: [
                "Yes. Our workforce solution includes project planning, task assignments, deadlines and progress tracking.",
              ],
            },
            {
              q: "Can businesses use workforce tools without recruitment services?",
              a: [
                "The products are designed as separate solutions. Access depends on the available plans and product modules.",
              ],
            },
            {
              q: "Is Cavaliers OS free to use?",
              a: [
                "Pricing depends on the product or service. Some platform features may be free, while others require a paid plan or service agreement.",
              ],
            },
            {
              q: "Do job seekers pay to apply for jobs?",
              a: [
                "Any applicable platform charges should be shown before use. Optional career services are separate from job applications.",
              ],
            },
            {
              q: "Are AI Career Support Agents free?",
              a: [
                "Access depends on the available free features, subscriptions and selected career tools.",
              ],
            },
            {
              q: "How much does recruitment cost?",
              a: [
                "Fees depend on the role, recruitment model and agreed services. Request a quote for your requirements.",
              ],
            },
            {
              q: "How are EOR and outsourcing services priced?",
              a: [
                "Pricing depends on the country, employment or delivery arrangement, team size and scope of work.",
              ],
            },
            {
              q: "How does Cavaliers OS protect personal information?",
              a: [
                "We aim to use appropriate access controls and data protection measures. Our Privacy Policy explains how personal information is collected and handled.",
              ],
            },
            {
              q: "How are employer and talent accounts verified?",
              a: [
                "Accounts may undergo profile review, identity or business verification and other relevant approval checks.",
              ],
            },
            {
              q: "How can I recognise suspicious job offers?",
              a: [
                "Be cautious of requests for passwords, unusual payments or sensitive information outside approved processes. Report suspicious activity.",
              ],
            },
            {
              q: "Can I control who sees my professional information?",
              a: [
                "Profile visibility depends on the privacy controls and account settings available for your profile.",
              ],
            },
            {
              q: "What should I do if I have an account problem?",
              a: [
                "Use the Help Centre or contact support with details of the issue. Never share your password.",
              ],
            },
            {
              q: "How can I report a suspicious employer, freelancer or listing?",
              a: [
                "Contact the support team or use available reporting features so the concern can be reviewed.",
              ],
            },
          ],
        },
        {
          label: "General",
          title: "General & accounts",
          count: "6 questions",
          items: [
            {
              q: "What is Cavaliers OS?",
              a: [
                "Cavaliers OS is a career, talent, hiring and workforce platform that helps professionals find opportunities and businesses recruit, employ and manage people.",
              ],
            },
            {
              q: "Who can use Cavaliers OS?",
              a: [
                "Job seekers, freelancers, professionals, startups, recruiters, HR teams and businesses of different sizes.",
              ],
            },
            {
              q: "Is Cavaliers OS only for recruitment?",
              a: [
                "No. Our solutions also cover career development, jobs, freelancing, outsourcing, global employment and workforce management.",
              ],
            },
            {
              q: "How do I create an account?",
              a: [
                "Choose the appropriate registration option for professionals, freelancers or employers and complete the required information.",
              ],
            },
            {
              q: "Does signing up mean my account is approved?",
              a: [
                "No. Registration and approval are separate. Some accounts may require verification before accessing specific services.",
              ],
            },
            {
              q: "Can I use more than one Cavaliers OS service?",
              a: [
                "Yes. You can access relevant products and services based on your account type, eligibility and selected plan.",
              ],
            },
          ],
        },
        {
          label: "Jobs",
          title: "Jobs & opportunities",
          count: "6 questions",
          items: [
            {
              q: "How do I find jobs on Cavaliers OS?",
              a: [
                "Visit the Job Marketplace to browse opportunities by role, industry, location and other available filters.",
              ],
            },
            {
              q: "Can I find remote and international jobs?",
              a: [
                "You can discover remote and international opportunities when employers publish them on the platform.",
              ],
            },
            {
              q: "How do I apply for a job?",
              a: [
                "Open a vacancy, review the requirements and follow the employer's application instructions.",
              ],
            },
            {
              q: "What is the AI Job Assistant & Job Search OS?",
              a: [
                "It's a career tool designed to help you discover relevant jobs, prepare applications and organise your job search.",
              ],
            },
            {
              q: "Can I track my job applications?",
              a: [
                "The Job Search OS is designed to help you organise applications, interview stages and follow-up activities.",
              ],
            },
            {
              q: "Does Cavaliers OS guarantee employment?",
              a: [
                "No. We provide tools, opportunities and career support, but employment decisions remain with hiring organisations.",
              ],
            },
          ],
        },
        {
          label: "AI Career",
          title: "AI career & professional services",
          count: "6 questions",
          items: [
            {
              q: "What are AI Career Support Agents?",
              a: [
                "AI-powered tools designed to help with résumés, LinkedIn, portfolios, interview preparation, career planning and freelancing.",
              ],
            },
            {
              q: "Can Cavaliers OS help improve my CV?",
              a: [
                "Yes. Our career services include résumé support through AI tools and available human-led services.",
              ],
            },
            {
              q: "Can you help optimise my LinkedIn profile?",
              a: [
                "Yes. Get support improving your professional headline, experience, skills and career positioning.",
              ],
            },
            {
              q: "Do you offer interview preparation?",
              a: [
                "Yes. Our career services include interview guidance, preparation tools and coaching options.",
              ],
            },
            {
              q: "What's the difference between AI and human career services?",
              a: [
                "AI agents provide self-service assistance. Human career services offer personalised reviews, consultations and coaching.",
              ],
            },
            {
              q: "Can I gain practical work experience?",
              a: [
                "Our opportunities ecosystem includes internships, industry-ready projects and practical experience initiatives, subject to availability and eligibility.",
              ],
            },
          ],
        },
        {
          label: "Freelancing",
          title: "Freelancing & marketplace",
          count: "6 questions",
          items: [
            {
              q: "What is the Talent & Freelancer Marketplace?",
              a: [
                "A marketplace designed for employers to discover professionals and for freelancers to access relevant work opportunities.",
              ],
            },
            {
              q: "How do I become a freelancer on Cavaliers OS?",
              a: [
                "Register as a freelancer, complete your professional profile and submit any required verification information.",
              ],
            },
            {
              q: "Can employers browse my profile?",
              a: [
                "Approved professional profiles may be discoverable by employers according to your account settings and marketplace rules.",
              ],
            },
            {
              q: "What kinds of freelance opportunities are available?",
              a: [
                "Opportunities may cover software, AI, data, design, marketing, business support and other professional services.",
              ],
            },
            {
              q: "What are Freelancer AI Career Agents?",
              a: [
                "AI tools designed to support freelancer profiles, proposals, portfolio development, client communication and career planning.",
              ],
            },
            {
              q: "Does Cavaliers OS guarantee freelance projects?",
              a: [
                "No. Project availability depends on employer demand, your skills, profile and engagement requirements.",
              ],
            },
          ],
        },
        {
          label: "Hiring",
          title: "Hiring & recruitment",
          count: "7 questions",
          items: [
            {
              q: "How can I hire talent through Cavaliers OS?",
              a: [
                "Create an employer account, browse the talent marketplace, post a vacancy or request recruitment assistance.",
              ],
            },
            {
              q: "Can I post jobs on Cavaliers OS?",
              a: [
                "Yes. The employer platform is designed for job advertising and applicant management, subject to account approval and service availability.",
              ],
            },
            {
              q: "Do you offer recruitment services?",
              a: [
                "Yes. Our Talent Search & Recruitment offering supports sourcing, screening, shortlisting and hiring coordination.",
              ],
            },
            {
              q: "Are candidates vetted?",
              a: [
                "Screening depends on the service and role. It may include profile reviews, skills assessments, portfolio evaluations and verification checks.",
              ],
            },
            {
              q: "Can I hire AI engineers and technical specialists?",
              a: [
                "Yes. We support recruitment across AI, machine learning, data, software development, cloud, DevOps and cybersecurity.",
              ],
            },
            {
              q: "Can I recruit an entire team?",
              a: [
                "Yes. Our recruitment services include multi-role hiring and dedicated team recruitment.",
              ],
            },
            {
              q: "How long does recruitment take?",
              a: [
                "Timelines vary by role, requirements and candidate availability. We discuss expectations after reviewing your hiring brief.",
              ],
            },
          ],
        },
        {
          label: "Outsourcing",
          title: "Outsourcing & managed teams",
          count: "5 questions",
          items: [
            {
              q: "What outsourcing services does Cavaliers OS offer?",
              a: [
                "Our offerings cover staff augmentation, managed teams, business process outsourcing and project-based services.",
              ],
            },
            {
              q: "What's the difference between outsourcing and recruitment?",
              a: [
                "Recruitment helps you hire people. Outsourcing involves engaging an external provider to deliver agreed work or manage a business function.",
              ],
            },
            {
              q: "Can I outsource software or AI development?",
              a: [
                "Technical outsourcing covers relevant AI, data and software projects, subject to scope and delivery capacity.",
              ],
            },
            {
              q: "Who manages an outsourced team?",
              a: [
                "It depends on the agreement. You may manage augmented staff directly or arrange managed team supervision.",
              ],
            },
            {
              q: "Can I increase my outsourced team later?",
              a: [
                "Team changes can be discussed according to your business needs and agreed contract terms.",
              ],
            },
          ],
        },
        {
          label: "EOR",
          title: "EOR & global employment",
          count: "5 questions",
          items: [
            {
              q: "What is an Employer of Record?",
              a: [
                "An EOR is a provider that legally employs workers on another company's behalf, handling agreed employment obligations.",
              ],
            },
            {
              q: "Can I employ someone abroad without a local company?",
              a: [
                "An EOR arrangement may allow this in supported countries, subject to local employment requirements.",
              ],
            },
            {
              q: "Who manages employees hired through EOR?",
              a: [
                "Your business manages their day-to-day work. The EOR handles its agreed legal employment responsibilities.",
              ],
            },
            {
              q: "Does EOR include payroll and benefits?",
              a: [
                "EOR services typically cover payroll, statutory contributions, employment documentation and relevant benefits administration.",
              ],
            },
            {
              q: "Which countries does Cavaliers OS support?",
              a: [
                "Country availability depends on active operational arrangements. Contact our team to confirm the markets relevant to your hiring plans.",
              ],
            },
          ],
        },
        {
          label: "HR",
          title: "HR & workforce management",
          count: "5 questions",
          items: [
            {
              q: "What is the Cavaliers OS workforce management platform?",
              a: [
                "A suite of tools designed to help businesses organise employees, HR administration, work and performance.",
              ],
            },
            {
              q: "Can I manage employee attendance and leave?",
              a: [
                "The platform includes planned capabilities for attendance records, leave requests and approval workflows.",
              ],
            },
            {
              q: "Can I manage employee performance?",
              a: [
                "Performance management tools are designed to support goals, KPIs, reviews and employee development.",
              ],
            },
            {
              q: "Does Cavaliers OS support project and task management?",
              a: [
                "Yes. Our workforce solution includes project planning, task assignments, deadlines and progress tracking.",
              ],
            },
            {
              q: "Can businesses use workforce tools without recruitment services?",
              a: [
                "The products are designed as separate solutions. Access depends on the available plans and product modules.",
              ],
            },
          ],
        },
        {
          label: "Pricing",
          title: "Pricing & payments",
          count: "5 questions",
          items: [
            {
              q: "Is Cavaliers OS free to use?",
              a: [
                "Pricing depends on the product or service. Some platform features may be free, while others require a paid plan or service agreement.",
              ],
            },
            {
              q: "Do job seekers pay to apply for jobs?",
              a: [
                "Any applicable platform charges should be shown before use. Optional career services are separate from job applications.",
              ],
            },
            {
              q: "Are AI Career Support Agents free?",
              a: [
                "Access depends on the available free features, subscriptions and selected career tools.",
              ],
            },
            {
              q: "How much does recruitment cost?",
              a: [
                "Fees depend on the role, recruitment model and agreed services. Request a quote for your requirements.",
              ],
            },
            {
              q: "How are EOR and outsourcing services priced?",
              a: [
                "Pricing depends on the country, employment or delivery arrangement, team size and scope of work.",
              ],
            },
          ],
        },
        {
          label: "Security, Trust",
          title: "Security, trust & support",
          count: "6 questions",
          items: [
            {
              q: "How does Cavaliers OS protect personal information?",
              a: [
                "We aim to use appropriate access controls and data protection measures. Our Privacy Policy explains how personal information is collected and handled.",
              ],
            },
            {
              q: "How are employer and talent accounts verified?",
              a: [
                "Accounts may undergo profile review, identity or business verification and other relevant approval checks.",
              ],
            },
            {
              q: "How can I recognise suspicious job offers?",
              a: [
                "Be cautious of requests for passwords, unusual payments or sensitive information outside approved processes. Report suspicious activity.",
              ],
            },
            {
              q: "Can I control who sees my professional information?",
              a: [
                "Profile visibility depends on the privacy controls and account settings available for your profile.",
              ],
            },
            {
              q: "What should I do if I have an account problem?",
              a: [
                "Use the Help Centre or contact support with details of the issue. Never share your password.",
              ],
            },
            {
              q: "How can I report a suspicious employer, freelancer or listing?",
              a: [
                "Contact the support team or use available reporting features so the concern can be reviewed.",
              ],
            },
          ],
        },
      ],
      id: "questions",
    },
    {
      type: "cta",
      title: "Didn't find your answer?",
      lead: ["Get help with your account, explore our services or speak with our team."],
      actions: [
        {
          label: "Contact Support",
          href: "/contact",
          variant: "yellow",
        },
        {
          label: "Explore Services",
          href: "/how-it-works",
          variant: "ghost",
        },
      ],
    },
  ],
};
