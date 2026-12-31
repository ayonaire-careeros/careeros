"use client";

import { useEffect, useState } from "react";

// Counts up to a number with a trailing plus, in 20 quick steps
export const CountUp = ({ to }: { to: number }) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setStep(20), 0);
      return () => window.clearTimeout(t);
    }
    const t = window.setInterval(() => setStep((s) => (s >= 20 ? s : s + 1)), 40);
    return () => window.clearInterval(t);
  }, []);
  return <>{`${Math.round((to * step) / 20)}${step >= 20 ? "+" : ""}`}</>;
};
