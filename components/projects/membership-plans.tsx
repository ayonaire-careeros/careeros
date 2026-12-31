"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { ProjectsPageContent } from "@/constants/data/projects-page";

// Monthly / annual toggle with the two membership cards
export const MembershipPlans = ({ plans }: { plans: ProjectsPageContent["plans"] }) => {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="ip-toggle" role="group" aria-label="Billing period">
        <button
          type="button"
          className={yearly ? undefined : "on"}
          aria-pressed={!yearly}
          onClick={() => setYearly(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          className={yearly ? "on" : undefined}
          aria-pressed={yearly}
          onClick={() => setYearly(true)}
        >
          Annual <small>{plans.saveBadge}</small>
        </button>
      </div>
      <div className="ip-plans">
        {plans.list.map((plan) => (
          <div key={plan.tier} className={plan.premium ? "ip-plan pr" : "ip-plan"}>
            {plan.badge && <span className="ip-pop">{plan.badge}</span>}
            <em>{plan.tier}</em>
            <h3>{plan.title}</h3>
            <div className="ip-price">
              <b>{yearly ? plan.yearly : plan.monthly}</b>
              <span>{yearly ? "/ year" : "/ month"}</span>
            </div>
            <p className="ip-save">{yearly ? plan.yearlyNote : plan.monthlyNote}</p>
            <Button variant={plan.premium ? "yellow" : "green"} href="/get-started">
              {plan.cta}
            </Button>
            <b className="ip-inc">{plan.includesTitle}</b>
            <ul>
              {plan.includes.map((line) => (
                <li key={line}>
                  <span aria-hidden="true">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            {plan.excluded && <p className="ip-not">{plan.excluded}</p>}
          </div>
        ))}
      </div>
      <p className="ip-disc">{plans.disclaimer}</p>
    </>
  );
};
