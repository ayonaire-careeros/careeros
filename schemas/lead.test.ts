import { describe, expect, it } from "vitest";
import { leadSchema } from "./lead";

const valid = {
  audience: "employer",
  need: "I need to recruit talent",
  name: "Ada Obi",
  email: "ada@company.com",
  company: "Acme",
  consent: true,
} as const;

describe("leadSchema", () => {
  it("accepts a complete employer request", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a company for employers only", () => {
    const employer = leadSchema.safeParse({ ...valid, company: "" });
    expect(employer.success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, audience: "candidate", company: "" }).success).toBe(
      true,
    );
  });

  it("rejects a bad email and a missing consent", () => {
    expect(leadSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });

  it("requires a service to be chosen", () => {
    expect(leadSchema.safeParse({ ...valid, need: "" }).success).toBe(false);
  });
});
