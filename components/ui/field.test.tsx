import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./field";
import { Input } from "./input";

describe("Field", () => {
  it("links the label to the control", () => {
    render(
      <Field label="Work email">
        <Input />
      </Field>,
    );
    expect(screen.getByLabelText("Work email")).toBeInTheDocument();
  });

  it("marks the control invalid and describes it with the error", () => {
    render(
      <Field label="Email" error="Enter a valid email address">
        <Input />
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email address");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address");
  });
});
