"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "@/components/ui/link";
import { useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registration } from "@/constants/registration";
import { cn } from "@/lib/utils";
import { registrationSchema, type RegistrationValues } from "@/schemas/auth";
import { authApi } from "@/lib/api/endpoints/auth";

type Step = 1 | 2 | 3 | 4;

const fieldsByStep: Record<number, FieldPath<RegistrationValues>[]> = {
  3: ["name", "email", "orgName", "password", "agree"],
};

const heading =
  "text-green m-0 text-[clamp(30px,3vw,42px)] leading-[1.1] font-semibold tracking-[-0.025em]";

// Three steps: account type, goals, then the account details
function Icon({ size = 22, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0B5224"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const accountIcon: Record<string, ReactNode> = {
  talent: (
    <Icon>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Icon>
  ),
  org: (
    <Icon>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0" />
      <path d="m16 11 2 2 4-4" />
    </Icon>
  ),
};

export const RegistrationFlow = () => {
  const [step, setStep] = useState<Step>(1);
  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      accountType: "talent",
      goals: [],
      name: "",
      email: "",
      orgName: "",
      password: "",
      agree: false,
    },
  });
  const { register, handleSubmit, control, setValue, trigger, formState } = form;
  const { errors, isSubmitting } = formState;
  const type = useWatch({ control, name: "accountType" });
  const goals = useWatch({ control, name: "goals" });
  const copy = registration.step2[type];

  const submit = handleSubmit(async (values) => {
    await authApi.register(values);
    setStep(4);
  });

  async function next() {
    const fields = fieldsByStep[step];
    if (fields && !(await trigger(fields))) return;
    setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  }

  function toggleGoal(goal: string) {
    setValue("goals", goals.includes(goal) ? goals.filter((g) => g !== goal) : [...goals, goal]);
  }

  const back = (
    <button
      type="button"
      onClick={() => setStep((s) => (s - 1) as Step)}
      className="text-sage mb-5 cursor-pointer text-sm font-semibold"
    >
      ← Back
    </button>
  );

  return (
    <form onSubmit={submit} noValidate className="mt-[26px] w-full max-w-[560px]">
      <div className="mb-8 flex gap-2" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <i
            key={n}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              n <= Math.min(step, 3) ? "bg-green" : "bg-line",
            )}
          />
        ))}
      </div>

      <div key={step} className="wkin-35">
        {step === 1 && (
          <div>
            <h1 className="text-green m-0 text-[clamp(34px,4.4vw,58px)] leading-[1.04] font-semibold tracking-[-0.035em]">
              {registration.step1.title}
            </h1>
            <p className="text-lead text-muted mt-3 mb-0">{registration.step1.lead}</p>
            <div className="rg-accts" role="radiogroup" aria-label="Account type">
              {registration.step1.accounts.map((a) => (
                <label key={a.value} className="rg-acct">
                  <input
                    type="radio"
                    value={a.value}
                    className="sr-only"
                    {...register("accountType")}
                  />
                  <span className="rg-ai">{accountIcon[a.value]}</span>
                  <span className="rg-at">
                    <b>{a.title}</b>
                    <span>{a.text}</span>
                  </span>
                  <span aria-hidden="true" className="rg-dot" />
                </label>
              ))}
            </div>
            <Button className="mt-[22px] w-full justify-between" onClick={next}>
              Continue
            </Button>
            <div className="rg-inv">
              <Icon size={18}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </Icon>
              <p>
                <b>{registration.step1.invite.title}</b> {registration.step1.invite.text}
              </p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            {back}
            <h2 className={heading}>{copy.title}</h2>
            <p className="text-lead text-muted mt-2.5 mb-0">{registration.step2.lead}</p>
            <div className="mt-6 grid gap-2.5">
              {copy.goals.map((g) => {
                const on = goals.includes(g);
                return (
                  <label
                    key={g}
                    className={cn(
                      "flex cursor-pointer items-center gap-3.5 rounded-2xl border-[1.5px] bg-white px-[18px] py-3.5 text-[15.5px] transition-colors",
                      on ? "border-green text-green" : "border-line",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggleGoal(g)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-5 flex-none place-items-center rounded-md border-2",
                        on ? "bg-green border-green text-white" : "border-line",
                      )}
                    >
                      {on && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      )}
                    </span>
                    {g}
                  </label>
                );
              })}
            </div>
            <Button className="mt-[22px] w-full justify-between" onClick={next}>
              Continue
            </Button>
          </div>
        )}

        {step === 3 && (
          <div>
            {back}
            <h2 className={heading}>{registration.step3.title}</h2>
            <p className="text-lead text-muted mt-2.5 mb-0">
              {type === "talent" ? registration.step3.talentLead : registration.step3.orgLead}
            </p>
            <div className="mt-[22px] grid gap-4">
              <Field label="Full name" error={errors.name?.message}>
                <Input placeholder="Ada Okafor" autoComplete="name" {...register("name")} />
              </Field>
              <Field label="Email address" error={errors.email?.message}>
                <Input
                  type="email"
                  placeholder="you@email.com"
                  autoComplete="email"
                  {...register("email")}
                />
              </Field>
              {type === "org" && (
                <Field label="Organisation name" error={errors.orgName?.message}>
                  <Input
                    placeholder="ABC Technologies"
                    autoComplete="organization"
                    {...register("orgName")}
                  />
                </Field>
              )}
              <Field label="Password" error={errors.password?.message}>
                <Input
                  type="password"
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  {...register("password")}
                />
              </Field>
            </div>
            <label className="text-muted mt-5 flex items-start gap-2.5 text-[14.5px]">
              <input type="checkbox" className="accent-green mt-1 size-4" {...register("agree")} />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="text-green font-semibold">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-green font-semibold">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.agree && (
              <p role="alert" className="mt-1.5 mb-0 text-[13px] text-[#A33A24]">
                {errors.agree.message}
              </p>
            )}
            <Button type="submit" className="mt-5 w-full justify-between" disabled={isSubmitting}>
              {isSubmitting ? "Creating…" : "Create Account"}
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="py-10 text-center" role="status">
            <div className="bg-green mx-auto mb-5 grid size-16 place-items-center rounded-full text-white">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-green m-0 text-[28px] font-semibold">{registration.done.title}</h3>
            <p className="text-lead text-muted mx-auto mt-2.5 mb-0">{registration.done.text}</p>
          </div>
        )}
      </div>

      <p className="text-muted mt-[22px] mb-0 text-[14.5px]">
        Already have an account?{" "}
        <Link href="/login" className="text-green font-semibold">
          Log in
        </Link>
      </p>
    </form>
  );
};
