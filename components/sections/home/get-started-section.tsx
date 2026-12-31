"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AudienceToggle } from "@/components/ui/audience-toggle";
import { Container } from "@/components/layout/container";
import { Field } from "@/components/ui/field";
import { Glyph } from "@/components/ui/glyph";
import { Heading } from "@/components/ui/heading";
import { ArrowUpRight } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { GlyphName } from "@/constants/glyphs";
import { cn } from "@/lib/utils";
import { leadSchema, type LeadInput } from "@/schemas/lead";
import { leadsApi } from "@/lib/api/endpoints/leads";
import type { Audience, FormContent } from "@/types/home";

const CHIP_GLYPHS: GlyphName[] = ["clock", "check", "chat"];

type FormValues = Omit<LeadInput, "consent"> & { consent: boolean };

// "Ready to take the next step?": what happens next on the left, an audience-aware request form on
// the right
export const GetStartedSection = ({ content }: { content: FormContent }) => {
  const [audience, setAudience] = useState<Audience>("employer");
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const copy = content[audience];

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(leadSchema) as never,
    defaultValues: {
      audience: "employer",
      need: "",
      name: "",
      email: "",
      company: "",
      message: "",
      consent: false,
    },
  });

  function changeAudience(next: Audience) {
    setAudience(next);
    setSent(false);
    setServerError("");
    setValue("audience", next);
    setValue("need", "");
    clearErrors();
  }

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    try {
      const result = await leadsApi.submitLead(values as LeadInput);
      if (result.ok) {
        setSent(true);
        reset({
          audience,
          need: "",
          name: "",
          email: "",
          company: "",
          message: "",
          consent: false,
        });
      } else {
        setServerError(result.message);
      }
    } catch {
      setServerError("Something went wrong. Please try again");
    }
  });

  return (
    <section id="start" aria-labelledby="start-title" className="bg-white py-16 min-[701px]:py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[520px_minmax(0,1fr)] lg:gap-[60px]">
        <div>
          <span id="start-title" className="sr-only">
            {content.heading}
          </span>
          <div className="max-w-[500px] pt-[18px]">
            <Heading lines={[content.heading]} accent={false} className="text-section" />
          </div>
          <p className="text-muted mt-5 mb-0 max-w-[460px] text-[18px] leading-[1.6]">
            {content.lead}
          </p>
          <div className="bg-green text-cream relative mt-10 w-full max-w-[520px] overflow-hidden rounded-[28px] px-[34px] pt-[34px] pb-[30px]">
            <div
              aria-hidden="true"
              className="absolute -top-[140px] -right-[120px] size-[360px] rounded-full bg-[radial-gradient(circle,rgba(237,172,38,.28),rgba(237,172,38,0)_65%)]"
            />
            <p className="text-yellow relative m-0 text-xs font-semibold tracking-[0.14em]">
              {content.next.eyebrow}
            </p>
            <ol className="relative m-0 mt-[22px] list-none p-0 before:absolute before:top-[22px] before:bottom-[22px] before:left-[19px] before:w-[1.5px] before:bg-[linear-gradient(#EDAC26,rgba(237,172,38,.15))] before:content-['']">
              {content.next.steps.map((step, i) => (
                <li key={step.num} className="relative flex items-start gap-[18px] py-[8.5px]">
                  <span
                    className={cn(
                      "border-yellow flex size-10 flex-none items-center justify-center rounded-full border-[1.5px] text-sm font-semibold",
                      i === 0 ? "bg-yellow text-green" : "bg-green text-yellow",
                    )}
                  >
                    {step.num}
                  </span>
                  <div>
                    <p className="text-cream m-0 mt-0.5 text-[18px] font-semibold">{step.title}</p>
                    <p className="m-0 mt-1 text-[14.5px] leading-[21px] text-[#C9D6C3]">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="border-cream/16 relative m-0 mt-[22px] flex list-none flex-wrap gap-2.5 border-t p-0 pt-5">
              {content.next.chips.map((chip, i) => (
                <li
                  key={chip}
                  className="bg-cream/8 border-cream/16 text-cream inline-flex items-center gap-2 rounded-[20px] border px-3.5 py-[9px] text-[13.5px] leading-[18px]"
                >
                  <Glyph name={CHIP_GLYPHS[i]} size={15} className="text-yellow" />
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          aria-labelledby="form-heading"
          className="bg-cream border-line rounded-[30px] border p-6 shadow-[0_30px_60px_-40px_rgba(11,82,36,.35)] sm:p-10"
        >
          <AudienceToggle
            tone="light"
            label="I am"
            labels={["I’m Hiring", "I’m Looking for Work"]}
            value={audience}
            onChange={changeAudience}
            className="bg-white"
          />
          <h3
            id="form-heading"
            className="text-green m-0 mt-7 text-[clamp(22px,2vw,26px)] leading-[1.27] font-semibold tracking-[-0.02em]"
          >
            {copy.title}
          </h3>
          <p className="text-muted m-0 mt-1.5 mb-5 text-[15px] leading-[19px]">{copy.sub}</p>

          <div className="home-fields grid gap-[17px] [&_label]:leading-[18px]">
            <Field label="What do you need? *" error={errors.need?.message}>
              <Select
                placeholder={audience === "candidate" ? "Select what you need" : "Select a service"}
                options={copy.options.map((o) => ({ value: o, label: o }))}
                {...register("need")}
              />
            </Field>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label="Full name *" error={errors.name?.message}>
                <Input
                  placeholder="Enter your full name"
                  autoComplete="name"
                  {...register("name")}
                />
              </Field>
              <Field label={`${copy.emailLabel} *`} error={errors.email?.message}>
                <Input
                  type="email"
                  placeholder={copy.emailPlaceholder}
                  autoComplete="email"
                  {...register("email")}
                />
              </Field>
            </div>
            {audience === "employer" && (
              <Field label="Company name *" error={errors.company?.message}>
                <Input
                  placeholder="Your company name"
                  autoComplete="organization"
                  {...register("company")}
                />
              </Field>
            )}
            <Field label="Tell us more (optional)" error={errors.message?.message}>
              <Textarea
                rows={3}
                className="h-[91px] min-h-0 resize-none"
                placeholder={copy.placeholder}
                {...register("message")}
              />
            </Field>
            <div>
              <label className="text-green flex cursor-pointer items-center gap-2.5 text-sm">
                <input type="checkbox" className="peer sr-only" {...register("consent")} />
                <span
                  aria-hidden="true"
                  className="border-green peer-checked:bg-green peer-focus-visible:ring-green/30 relative size-5 flex-none rounded-md border-[1.5px] bg-white transition peer-focus-visible:ring-4 peer-checked:after:absolute peer-checked:after:top-[2px] peer-checked:after:left-[6px] peer-checked:after:h-2.5 peer-checked:after:w-[5px] peer-checked:after:rotate-45 peer-checked:after:border-2 peer-checked:after:border-t-0 peer-checked:after:border-l-0 peer-checked:after:border-white"
                />
                {content.consent}
              </label>
              {errors.consent?.message && (
                <p role="alert" className="m-0 mt-1.5 text-[13px] font-medium text-[#B3261E]">
                  {errors.consent.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green focus-visible:ring-green/30 flex h-[58px] w-full cursor-pointer items-center justify-center gap-3 rounded-[29px] text-base font-semibold text-white transition-[transform,translate,scale,rotate,box-shadow] duration-300 outline-none hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(11,82,36,.7)] focus-visible:ring-4 disabled:cursor-progress disabled:opacity-70"
            >
              {sent ? "Request sent ✓" : isSubmitting ? "Sending…" : content.submit}
              {!sent && <ArrowUpRight className="text-yellow" size={15} />}
            </button>
            {sent && (
              <p
                role="status"
                className="text-green m-0 rounded-[14px] bg-[#E4EDE1] px-[18px] py-3.5 font-semibold"
              >
                ✓ {content.done}
              </p>
            )}
            {serverError && (
              <p role="alert" className="m-0 text-sm font-medium text-[#B3261E]">
                {serverError}
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
};
