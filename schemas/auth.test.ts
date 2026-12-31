import { describe, expect, it } from "vitest";
import { loginSchema, registrationSchema, signUpSchema } from "./auth";

describe("auth schemas", () => {
  it("accepts a valid login", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "x", remember: true }).success).toBe(
      true,
    );
  });

  it("rejects a bad email on login", () => {
    expect(loginSchema.safeParse({ email: "nope", password: "x", remember: false }).success).toBe(
      false,
    );
  });

  it("needs 8 characters for a new password", () => {
    const base = { accountType: "talent", name: "Amina Bello", email: "a@b.co" } as const;
    expect(signUpSchema.safeParse({ ...base, password: "short" }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...base, password: "longenough" }).success).toBe(true);
  });

  it("needs an organisation name only for employer accounts", () => {
    const base = {
      goals: [],
      name: "Ada Okafor",
      email: "a@b.co",
      password: "longenough",
      agree: true,
    };
    expect(
      registrationSchema.safeParse({ ...base, accountType: "talent", orgName: "" }).success,
    ).toBe(true);
    expect(registrationSchema.safeParse({ ...base, accountType: "org", orgName: "" }).success).toBe(
      false,
    );
    expect(
      registrationSchema.safeParse({ ...base, accountType: "org", orgName: "ABC Tech" }).success,
    ).toBe(true);
  });

  it("needs the terms to be accepted", () => {
    const base = {
      accountType: "talent",
      goals: [],
      name: "Ada Okafor",
      email: "a@b.co",
      orgName: "",
      password: "longenough",
    };
    expect(registrationSchema.safeParse({ ...base, agree: false }).success).toBe(false);
  });
});
