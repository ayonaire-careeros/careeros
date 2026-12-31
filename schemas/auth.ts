import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
  remember: z.boolean(),
});

export const signUpSchema = z.object({
  accountType: z.enum(["talent", "org"]),
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Use at least 8 characters"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;

export const registrationSchema = z
  .object({
    accountType: z.enum(["talent", "org"]),
    goals: z.array(z.string()),
    name: z.string().trim().min(2, "Enter your full name"),
    email: z.email("Enter a valid email address"),
    orgName: z.string().trim(),
    password: z.string().min(8, "Use at least 8 characters"),
    agree: z.boolean().refine((v) => v, "Please accept the Terms and Privacy Policy"),
  })
  .refine((v) => v.accountType !== "org" || v.orgName.length > 1, {
    path: ["orgName"],
    message: "Enter your organisation’s name",
  });

export type RegistrationValues = z.infer<typeof registrationSchema>;
