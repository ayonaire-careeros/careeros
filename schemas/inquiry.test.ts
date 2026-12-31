import { describe, expect, it } from "vitest";
import type { FormSpec } from "@/types/page";
import { validateInquiry } from "./inquiry";

const spec: FormSpec = {
  rows: [
    [
      { name: "name", label: "Full name", kind: "text", required: true },
      { name: "email", label: "Work email", kind: "email", required: true },
    ],
    [{ name: "msg", label: "Message", kind: "textarea", optional: true }],
  ],
  consent: { text: "I agree", link: null },
  submit: "Send",
};

describe("validateInquiry", () => {
  it("asks for empty required fields and consent", () => {
    const errors = validateInquiry(spec, {}, false);
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.consent).toBeDefined();
    expect(errors.msg).toBeUndefined();
  });

  it("rejects a malformed email", () => {
    expect(validateInquiry(spec, { name: "Ada", email: "ada@" }, true).email).toMatch(/valid/);
  });

  it("passes a complete form", () => {
    expect(validateInquiry(spec, { name: "Ada", email: "ada@x.co" }, true)).toEqual({});
  });
});
