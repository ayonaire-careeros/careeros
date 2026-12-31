import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion } from "./accordion";

const items = [
  { value: "1", question: "First question", answer: "First answer" },
  { value: "2", question: "Second question", answer: "Second answer" },
];

describe("Accordion", () => {
  it("opens one item at a time", async () => {
    render(<Accordion items={items} defaultValue="1" />);
    const first = screen.getByRole("button", { name: "First question" });
    const second = screen.getByRole("button", { name: "Second question" });
    expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
  });

  it("can close the open item", async () => {
    render(<Accordion items={items} defaultValue="1" />);
    const first = screen.getByRole("button", { name: "First question" });
    await userEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
  });
});
