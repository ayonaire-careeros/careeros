import { describe, expect, it } from "vitest";
import { newsletterSchema } from "./newsletter";

describe("newsletterSchema", () => {
  it("accepts a valid email and trims it", () => {
    expect(newsletterSchema.parse({ email: "  hello@cavaliersos.com " }).email).toBe(
      "hello@cavaliersos.com",
    );
  });
  it("rejects an empty value", () => {
    const r = newsletterSchema.safeParse({ email: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toBe("Enter your email address");
  });
  it("rejects a malformed address", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
  });
});
