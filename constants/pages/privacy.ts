import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "privacy",
  template: "legal",
  title: "Privacy Policy",
  description: "How Cavaliers OS collects, uses and protects personal data.",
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
          label: "Privacy Policy",
        },
      ],
      title: "Privacy **policy**",
      lead: "What we collect, why we collect it, and the choices you have.",
      actions: [],
    },
    {
      type: "legal",
      updated: "Last updated: 1 November 2026",
      toc: [
        {
          label: "1. Who we are",
          href: "#s0",
        },
        {
          label: "2. What we collect",
          href: "#s1",
        },
        {
          label: "3. How we use it",
          href: "#s2",
        },
        {
          label: "4. AI and automated processing",
          href: "#s3",
        },
        {
          label: "5. Sharing",
          href: "#s4",
        },
        {
          label: "6. Your rights",
          href: "#s5",
        },
        {
          label: "7. Security and retention",
          href: "#s6",
        },
        {
          label: "8. Contact",
          href: "#s7",
        },
      ],
      sections: [
        {
          id: "s0",
          title: "1. Who we are",
          body: [
            {
              p: "Cavaliers OS is the data controller for personal data collected through our websites and services, except where we process data on behalf of an employer using our HR products, in which case the employer is the controller.",
            },
          ],
        },
        {
          id: "s1",
          title: "2. What we collect",
          body: [
            {
              p: "Account details such as your name and email; profile information such as experience, skills and links; application and hiring activity; employee data entered by employers into HR products; payment details handled by our payment providers; and usage data from cookies and analytics.",
            },
          ],
        },
        {
          id: "s2",
          title: "3. How we use it",
          body: [
            {
              p: "To run and improve our services, match candidates with opportunities, process payments, provide support, keep the platform secure and meet legal obligations. We only send marketing with your consent, and you can opt out at any time.",
            },
          ],
        },
        {
          id: "s3",
          title: "4. AI and automated processing",
          body: [
            {
              p: "We use AI to help match, screen and write. Screening results are explainable and reviewable, and hiring decisions are made by people. You can ask for a human review of any automated outcome that affects you.",
            },
          ],
        },
        {
          id: "s4",
          title: "5. Sharing",
          body: [
            {
              p: "We share profile information with employers only when you apply or make your profile visible. We use trusted service providers under contract, and never sell your personal data.",
            },
          ],
        },
        {
          id: "s5",
          title: "6. Your rights",
          body: [
            {
              p: "Depending on where you live, you may access, correct, delete or export your data, and object to certain processing. Contact privacy@cavaliersos.com to make a request.",
            },
          ],
        },
        {
          id: "s6",
          title: "7. Security and retention",
          body: [
            {
              p: "We use encryption, access controls and audit logs to protect data. We keep data only as long as needed for the purposes above or as the law requires.",
            },
          ],
        },
        {
          id: "s7",
          title: "8. Contact",
          body: [
            {
              p: "Questions about privacy? Email privacy@cavaliersos.com.",
            },
          ],
        },
      ],
    },
  ],
};
