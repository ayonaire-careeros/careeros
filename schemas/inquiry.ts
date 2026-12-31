import type { FormField, FormSpec } from "@/types/page";

export type InquiryValues = Record<string, string>;
export type InquiryErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Fields that must be filled in: marked required and not marked optional
function needed(field: FormField): boolean {
  return Boolean(field.required) && !field.optional;
}

// Checks a page form against its spec
export function validateInquiry(
  spec: FormSpec,
  values: InquiryValues,
  consent: boolean,
): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const field of spec.rows.flat()) {
    const value = (values[field.name] ?? "").trim();
    if (needed(field) && !value) errors[field.name] = "Please complete this field.";
    else if (value && field.kind === "email" && !EMAIL.test(value))
      errors[field.name] = "Please enter a valid email address.";
  }
  if (spec.consent && !consent) errors.consent = "Please agree to be contacted.";
  return errors;
}
