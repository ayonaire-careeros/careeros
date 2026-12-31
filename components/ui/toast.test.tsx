import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "./toast";

function Trigger() {
  const { toast } = useToast();
  return <button onClick={() => toast("Saved to your shortlist")}>Save</button>;
}

afterEach(() => vi.useRealTimers());

describe("Toast", () => {
  it("announces the message and hides it after the timeout", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Saved to your shortlist");
    expect(status).toHaveClass("is-on");
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(status).not.toHaveClass("is-on");
  });

  it("throws a clear error outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow("useToast must be used inside <ToastProvider>");
    spy.mockRestore();
  });
});
