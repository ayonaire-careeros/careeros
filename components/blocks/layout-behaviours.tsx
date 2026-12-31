"use client";

import { useEffect } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Small behaviours for stored layouts, wired by data attributes: search chips that fill the search
// box, the talent carousel arrows, the monthly/yearly price switch and the demo request form
export const LayoutBehaviours = () => {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      const chip = target.closest<HTMLElement>(".fl-chip[data-q]");
      if (chip) {
        const input = document.querySelector<HTMLInputElement>(".fl-search input");
        if (input) {
          input.value = chip.dataset.q ?? "";
          input.focus();
        }
        return;
      }

      const arrow = target.closest<HTMLElement>("[data-fl]");
      const track = document.querySelector<HTMLElement>("[data-fltrack]");
      if (arrow && track) {
        const card = track.querySelector<HTMLElement>(".fl-t");
        track.scrollBy({
          left: Number(arrow.dataset.fl) * ((card?.offsetWidth ?? 300) + 20),
          behavior: "smooth",
        });
        return;
      }

      const bill = target.closest<HTMLElement>("[data-jbill]");
      if (bill) {
        const yearly = bill.dataset.jbill === "y";
        document
          .querySelectorAll<HTMLElement>("[data-jbill]")
          .forEach((b) => b.classList.toggle("on", b === bill));
        document.querySelectorAll<HTMLElement>(".jb-plan [data-pm]").forEach((p) => {
          p.textContent = `$${yearly ? p.dataset.py : p.dataset.pm}`;
        });
      }
    };

    const onSubmit = (e: SubmitEvent) => {
      const form = (e.target as HTMLElement).closest<HTMLFormElement>("[data-demo]");
      if (!form) return;
      e.preventDefault();
      let first: HTMLInputElement | null = null;
      form.querySelectorAll<HTMLInputElement>("input[required]").forEach((input) => {
        const value = input.value.trim();
        const ok = !!value && (input.type !== "email" || EMAIL.test(value));
        input.classList.toggle("bad", !ok);
        input.setAttribute("aria-invalid", String(!ok));
        if (!ok && !first) first = input;
      });
      if (first) {
        (first as HTMLInputElement).focus();
        return;
      }
      const done = form.querySelector<HTMLElement>("[data-demodone]");
      if (done) done.hidden = false;
      const submit = form.querySelector<HTMLButtonElement>("button[type=submit]");
      if (submit) submit.disabled = true;
    };

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
};
