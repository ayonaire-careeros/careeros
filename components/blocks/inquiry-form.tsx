"use client";

import Link from "@/components/ui/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { validateInquiry, type InquiryErrors } from "@/schemas/inquiry";
import { leadsApi } from "@/lib/api/endpoints/leads";
import type { FormField, FormSpec } from "@/types/page";

function Control({
  field,
  value,
  onChange,
}: {
  field: FormField;
  value: string;
  onChange: (v: string) => void;
}) {
  if (field.kind === "select") {
    return (
      <Select
        name={field.name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Select…"
        options={(field.options ?? []).map((o) => ({ value: o, label: o }))}
      />
    );
  }
  if (field.kind === "textarea") {
    return (
      <Textarea
        name={field.name}
        value={value}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  return (
    <Input
      name={field.name}
      type={field.kind}
      value={value}
      placeholder={field.placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// Form built from a typed spec: validates, sends through the inquiry service, then shows a
// thank-you
export const InquiryForm = ({ spec, page }: { spec: FormSpec; page: string }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [type, setType] = useState(spec.segments?.[0]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateInquiry(spec, values, consent);
    setErrors(found);
    if (Object.keys(found).length) return;
    setState("sending");
    await leadsApi.submitInquiry(page, type ? { ...values, _type: type } : values);
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div
        role="status"
        className="border-line rounded-[30px] border bg-white p-10 text-center shadow-[0_40px_80px_-50px_rgba(11,82,36,.5)]"
      >
        <div className="bg-green mx-auto mb-[22px] flex size-[76px] items-center justify-center rounded-full">
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#EDAC26"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-green m-0 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.025em]">
          {spec.success?.title ?? "Thank you, we’ve got it"}
        </h3>
        <p className="text-muted mx-auto mt-3 mb-0 max-w-[420px] text-[17px] leading-[1.6]">
          {spec.success?.text ?? "A member of our team will be in touch within one business day."}
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="border-line rounded-[30px] border bg-white p-[26px] shadow-[0_40px_80px_-50px_rgba(11,82,36,.5)] min-[701px]:p-10"
    >
      {spec.segments && (
        <div role="group" aria-label="Type" className="seg">
          {spec.segments.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === type}
              className={s === type ? "on" : undefined}
              onClick={() => setType(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {/* every field keeps the design's 16px below it, also inside a stacked row */}
      <div>
        {spec.rows.map((row, i) => (
          <div
            key={i}
            className={row.length > 1 ? "grid gap-x-4 gap-y-4 sm:grid-cols-2 sm:gap-y-0" : "grid"}
          >
            {row.map((f) => (
              <Field
                key={f.name}
                className="mb-4"
                label={f.label}
                optional={f.optional}
                error={errors[f.name]}
              >
                <Control
                  field={f}
                  value={values[f.name] ?? ""}
                  onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))}
                />
              </Field>
            ))}
          </div>
        ))}
      </div>
      {spec.consent && (
        <div className="mb-[18px]">
          <label className="text-muted flex items-start gap-2.5 text-sm leading-[1.5]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="accent-green mt-0.5 size-[18px] flex-none"
              aria-invalid={errors.consent ? true : undefined}
            />
            <span>
              {spec.consent.link ? (
                <>
                  {spec.consent.text.split(spec.consent.link.label)[0]}
                  <Link href={spec.consent.link.href} className="text-green underline">
                    {spec.consent.link.label}
                  </Link>
                  {spec.consent.text.split(spec.consent.link.label)[1]}
                </>
              ) : (
                spec.consent.text
              )}
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="m-0 mt-1.5 text-[13px] font-medium text-[#B3261E]">
              {errors.consent}
            </p>
          )}
        </div>
      )}
      <Button type="submit" disabled={state === "sending"} className="w-full justify-between">
        {state === "sending" ? "Sending…" : spec.submit}
      </Button>
    </form>
  );
};
