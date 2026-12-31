import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs } from "./tabs";

const items = [
  { value: "a", label: "First", content: <p>Panel A</p> },
  { value: "b", label: "Second", content: <p>Panel B</p> },
];

describe("Tabs", () => {
  it("shows the first panel and switches on click", async () => {
    render(<Tabs items={items} />);
    expect(screen.getByText("Panel A")).toBeVisible();
    await userEvent.click(screen.getByRole("tab", { name: "Second" }));
    expect(screen.getByText("Panel B")).toBeVisible();
    expect(screen.getByRole("tab", { name: "Second" })).toHaveAttribute("aria-selected", "true");
  });

  it("moves between tabs with the arrow keys", async () => {
    render(<Tabs items={items} />);
    screen.getByRole("tab", { name: "First" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Second" })).toHaveFocus();
  });
});
