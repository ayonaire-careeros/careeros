import type { PageContent } from "@/types/page";

export const page: PageContent = {
  slug: "terms",
  template: "legal",
  title: "Terms & Conditions",
  description: "Terms & Conditions for using Cavaliers OS.",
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
          label: "Terms & Conditions",
        },
      ],
      title: "Terms & **conditions**",
      lead: "The rules for using Cavaliers OS products and services. Please read them carefully.",
      actions: [],
    },
    {
      type: "legal",
      updated: "Last updated: 1 November 2026",
      toc: [
        {
          label: "1. About these terms",
          href: "#s0",
        },
        {
          label: "2. Accounts and approval",
          href: "#s1",
        },
        {
          label: "3. Using the marketplace",
          href: "#s2",
        },
        {
          label: "4. AI features",
          href: "#s3",
        },
        {
          label: "5. Payments and subscriptions",
          href: "#s4",
        },
        {
          label: "6. Services with no guaranteed outcome",
          href: "#s5",
        },
        {
          label: "7. Acceptable use",
          href: "#s6",
        },
        {
          label: "8. Liability",
          href: "#s7",
        },
        {
          label: "9. Changes and contact",
          href: "#s8",
        },
      ],
      sections: [
        {
          id: "s0",
          title: "1. About these terms",
          body: [
            {
              p: "These terms govern your use of the Cavaliers OS websites, apps and services. By creating an account or using our services, you agree to them. If you use Cavaliers OS on behalf of an organisation, you confirm you have authority to bind it.",
            },
          ],
        },
        {
          id: "s1",
          title: "2. Accounts and approval",
          body: [
            {
              p: "You must give accurate information and keep your login details secure. Creating an account does not mean automatic approval. We review candidate and employer applications and may approve, decline or suspend accounts to keep the platform trusted.",
            },
          ],
        },
        {
          id: "s2",
          title: "3. Using the marketplace",
          body: [
            {
              p: "Employers are responsible for their job posts, hiring decisions and employment terms. Professionals are responsible for the accuracy of their profiles. Contracts made through the marketplace are between the employer and the professional unless stated otherwise.",
            },
          ],
        },
        {
          id: "s3",
          title: "4. AI features",
          body: [
            {
              p: "Our AI tools help you write, match and prepare. Their output may be imperfect, so review it before you use it. AI screening is designed to support human decisions, not replace them.",
            },
          ],
        },
        {
          id: "s4",
          title: "5. Payments and subscriptions",
          body: [
            {
              p: "Paid plans are billed in advance. Subscriptions renew automatically until cancelled. Refunds are handled in line with our refund policy and applicable law.",
            },
          ],
        },
        {
          id: "s5",
          title: "6. Services with no guaranteed outcome",
          body: [
            {
              p: "Career services, training, internships and job placement assistance improve your chances but do not guarantee employment. Completing an internship is not the same as being offered a job.",
            },
          ],
        },
        {
          id: "s6",
          title: "7. Acceptable use",
          body: [
            {
              p: "Do not misuse the platform. That includes posting false jobs, scraping data, harassing other users, or attempting to access systems without permission.",
            },
          ],
        },
        {
          id: "s7",
          title: "8. Liability",
          body: [
            {
              p: "To the extent permitted by law, Cavaliers OS is not liable for indirect or consequential losses. Nothing in these terms limits liability that cannot be limited by law.",
            },
          ],
        },
        {
          id: "s8",
          title: "9. Changes and contact",
          body: [
            {
              p: "We may update these terms and will tell you about material changes. Questions? Contact legal@cavaliersos.com.",
            },
          ],
        },
      ],
    },
  ],
};
