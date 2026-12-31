import { z } from "zod";

// Home "Ready to take the next step?" form
export const leadSchema = z
  .object({
    audience: z.enum(["employer", "candidate"]),
    need: z.string().min(1, "Choose what you need"),
    name: z.string().trim().min(1, "Enter your full name"),
    email: z
      .string()
      .trim()
      .min(1, "Enter your email address")
      .email("Enter a valid email address"),
    company: z.string().trim().optional(),
    message: z.string().trim().max(1000, "Keep this under 1,000 characters").optional(),
    consent: z.literal(true, { error: "Please agree to be contacted" }),
  })
  .superRefine((value, ctx) => {
    if (value.audience === "employer" && !value.company) {
      ctx.addIssue({ code: "custom", path: ["company"], message: "Enter your company name" });
    }
  });

export type LeadInput = z.infer<typeof leadSchema>;
