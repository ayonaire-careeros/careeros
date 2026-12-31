"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SelectMenu } from "@/components/ui/select-menu";
import { useToast } from "@/components/ui/toast";
import { leadsApi } from "@/lib/api/endpoints/leads";
import type { AiPlan } from "@/types/page";

const buyers = ["Myself", "A team or organisation", "An academy or career centre"];
const inputClass =
  "box-border w-full rounded-xl border border-[#DCD5BE] bg-white px-3.5 py-3 text-[15px]";
const labelClass = "text-green mt-3 mb-1.5 block text-[13.5px] font-semibold";

type Request = NonNullable<AiPlan["cta"]["request"]>;

// A plan button that asks for details in a dialog before going anywhere
export const PlanRequest = ({ cta, className }: { cta: AiPlan["cta"]; className?: string }) => {
  const [open, setOpen] = useState(false);
  const request = cta.request as Request;
  const custom = request.kind === "custom";
  const title = custom ? "Build my plan" : request.title;

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {cta.label}
      </button>
      <Modal open={open} onOpenChange={setOpen} title={title}>
        <RequestForm request={request} onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
};

function RequestForm({ request, onDone }: { request: Request; onDone: () => void }) {
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState("");
  const custom = request.kind === "custom";

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (custom && !values.name?.trim()) return setError("Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email?.trim() ?? ""))
      return setError("Enter a valid email address.");
    onDone();
    await leadsApi.submitInquiry(window.location.pathname, { ...values, plan: request.name });
    if (custom) return toast("Thanks. We’ll be in touch with a tailored plan.");
    toast("Almost there. Create your account to finish checkout.");
    setTimeout(() => router.push("/get-started"), 700);
  }

  return (
    <form noValidate onSubmit={send}>
      <p className="text-muted m-0 text-[14.5px]">
        {custom
          ? `Tell us what you need for ${request.name} and we’ll come back with a tailored plan.`
          : request.text}
      </p>
      {custom && (
        <label className={labelClass}>
          Name
          <input name="name" autoComplete="name" className={`mt-1.5 ${inputClass}`} />
        </label>
      )}
      {!custom && (
        <div>
          <span className={labelClass}>Billing</span>
          <SelectMenu name="billing" aria-label="Billing" defaultValue="monthly">
            <option value="monthly">Monthly · {request.monthly}/month</option>
            <option value="yearly">Yearly · {request.yearly}/year (save 20%)</option>
          </SelectMenu>
        </div>
      )}
      <label className={labelClass}>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder={custom ? undefined : "you@example.com"}
          className={`mt-1.5 ${inputClass}`}
        />
      </label>
      {custom && (
        <>
          <div>
            <span className={labelClass}>I’m buying for</span>
            <SelectMenu name="for" aria-label="I’m buying for">
              {buyers.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </SelectMenu>
          </div>
          <label className={labelClass}>
            What do you need?
            <textarea
              name="need"
              placeholder="e.g. higher limits, human résumé review, 40 student seats"
              className={`mt-1.5 min-h-24 resize-y ${inputClass}`}
            />
          </label>
        </>
      )}
      <p role="alert" className="m-0 mt-1.5 min-h-[18px] text-[13px] text-[#A33A24]">
        {error}
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="yellow" size="sm">
          {custom ? "Send request" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
