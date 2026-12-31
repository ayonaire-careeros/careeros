import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { RegistrationFlow } from "@/components/auth/registration-flow";
import { Container } from "@/components/layout/container";
import { registration } from "@/constants/registration";

export const metadata: Metadata = pageMetadata({
  title: "Get Started",
  description: "Create your Cavaliers OS account as a professional or as an organisation.",
  path: "/get-started",
});

export default function GetStartedPage() {
  return (
    <div data-template="registration">
      <section className="relative overflow-hidden pt-[120px] pb-20 min-[701px]:pt-[150px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-[180px] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.2),rgba(237,172,38,0)_65%)]"
        />
        <Container>
          <div className="relative grid items-stretch gap-14 lg:grid-cols-[1.1fr_.9fr]">
            <RegistrationFlow />
            <div className="relative min-h-[640px]">
              <div className="absolute inset-y-0 right-0 w-[86%] overflow-hidden rounded-[32px] bg-[#cfdcc9]">
                <Image
                  src="/assets/images/people/p3.jpg"
                  alt=""
                  fill
                  priority
                  sizes="480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,82,36,0)_40%,rgba(11,82,36,.6))]" />
              </div>
              <div className="bg-green absolute bottom-[60px] left-0 min-w-[220px] rounded-[20px] px-5 py-[18px] shadow-[0_30px_60px_-24px_rgba(11,82,36,.6)]">
                <div className="text-yellow text-xs font-semibold tracking-[0.08em] uppercase">
                  {registration.float.label}
                </div>
                <div className="mt-1.5 text-xl font-semibold text-white">
                  {registration.float.value}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
