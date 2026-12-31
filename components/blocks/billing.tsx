"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const BillingContext = createContext(false);

// Wraps plan cards with a monthly/yearly switch
export const BillingScope = ({ children, label }: { children: ReactNode; label?: string }) => {
  const [yearly, setYearly] = useState(false);
  return (
    <BillingContext.Provider value={yearly}>
      <div className="mb-10 flex items-center justify-center gap-3.5 text-[15px] font-medium">
        <span className={cn(!yearly ? "text-green" : "text-muted")}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label={label ?? "Switch billing period"}
          onClick={() => setYearly((v) => !v)}
          className={cn(
            "relative h-7 w-[52px] cursor-pointer rounded-full transition-colors",
            yearly ? "bg-green" : "bg-line",
          )}
        >
          <span
            className={cn(
              "ease-brand absolute top-1 left-1 size-5 rounded-full bg-white transition-transform duration-[400ms]",
              yearly && "translate-x-6",
            )}
          />
        </button>
        <span className={cn(yearly ? "text-green" : "text-muted")}>
          Yearly <em className="text-sage ml-1 text-xs font-semibold not-italic">Save 20%</em>
        </span>
      </div>
      {children}
    </BillingContext.Provider>
  );
};

// Price that follows the surrounding billing switch
export const PlanPrice = ({ monthly, yearly }: { monthly: string; yearly?: string }) => {
  const isYearly = useContext(BillingContext);
  const price = isYearly && yearly ? yearly : monthly;
  // A new key replays the slide-in whenever the price changes
  return (
    <span key={price} className="fx-price">
      {price}
    </span>
  );
};
