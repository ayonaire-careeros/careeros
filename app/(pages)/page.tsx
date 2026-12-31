import type { Metadata } from "next";
import { ButtonRipple } from "@/components/animations/button-ripple";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, pageMetadata } from "@/lib/seo";
import { CaseStudiesSection } from "@/components/sections/home/case-studies-section";
import { FaqSection } from "@/components/sections/home/faq-section";
import { FinalCtaSection } from "@/components/sections/home/final-cta-section";
import { GetStartedSection } from "@/components/sections/home/get-started-section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { InsightsSection } from "@/components/sections/home/insights-section";
import { NeedsSection } from "@/components/sections/home/needs-section";
import { NetworkSection } from "@/components/sections/home/network-section";
import { NumbersSection } from "@/components/sections/home/numbers-section";
import { ProblemFinder } from "@/components/sections/home/problem-finder";
import { ProcessSection } from "@/components/sections/home/process-section";
import { ServicesSection } from "@/components/sections/home/services-section";
import { SolutionsSection } from "@/components/sections/home/solutions-section";
import { SupportedBySection } from "@/components/sections/home/supported-by-section";
import { TeamSection } from "@/components/sections/home/team-section";
import { TechTalentSection } from "@/components/sections/home/tech-talent-section";
import { TestimonialsSection } from "@/components/sections/home/testimonials-section";
import { TrustSection } from "@/components/sections/home/trust-section";
import { TrustedBySection } from "@/components/sections/home/trusted-by-section";
import { VettingSection } from "@/components/sections/home/vetting-section";
import { homeApi } from "@/lib/api/endpoints/home";
import { defaultFilter, filterProblems } from "@/lib/problems";

export const metadata: Metadata = pageMetadata({
  title: "Cavaliers OS | Hire the right people and manage your team in one place",
  description:
    "Cavaliers OS connects the people, opportunities and tools you need: specialist talent recruitment, freelancers, global employment and workforce management.",
  path: "/",
});

export default async function HomePage() {
  const content = await homeApi.getHomeContent();
  const firstProblems = filterProblems(content.problems.items, {
    audience: "employer",
    filter: defaultFilter("employer"),
    showAll: false,
    search: "",
  });
  return (
    <>
      <JsonLd data={organizationSchema} />
      {/* marks the page for the styles that only the Home design has */}
      <span data-page="home" hidden />
      {/* the Home design fades content up from further down than other pages */}
      <style>{`@keyframes fadeup{from{opacity:0;transform:translateY(24px)}}`}</style>
      <ButtonRipple />
      <HeroSection content={content.hero} />
      <TrustedBySection content={content.trusted} />
      <NeedsSection content={content.needs} />
      <ProblemFinder content={{ ...content.problems, items: firstProblems }} />
      <SolutionsSection content={content.solutions} />
      <NumbersSection content={content.numbers} />
      <TechTalentSection content={content.tech} />
      <ProcessSection content={content.process} />
      <VettingSection content={content.vetting} />
      <ServicesSection content={content.services} />
      <NetworkSection content={content.network} />
      <TeamSection content={content.team} />
      <TestimonialsSection content={content.testimonials} />
      <CaseStudiesSection content={content.cases} />
      <TrustSection content={content.trust} />
      <SupportedBySection content={content.supported} />
      <GetStartedSection content={content.form} />
      <FaqSection content={content.faq} />
      <InsightsSection content={content.insights} />
      <FinalCtaSection content={content.finalCta} />
    </>
  );
}
