"use client";

import { useEffect, useState } from "react";
import { MatchDialog } from "@/components/boards/talent-finder";
import { Modal } from "@/components/ui/modal";
import type { FinderJob, FinderTalent } from "@/types/board";

// Turns the short profile stored on a card (`data-tm`) into what the match dialog scores
function toTalent(raw: string): FinderTalent | null {
  try {
    const p = JSON.parse(raw) as {
      n: string;
      r: string;
      skills: string[];
      rate: string;
      avail?: string;
    };
    return {
      id: p.n,
      name: p.n,
      image: null,
      role: p.r,
      location: "",
      skills: p.skills,
      rate: Number(p.rate.replace(/\D/g, "")),
      rating: 0,
      jobsDone: 0,
      available: /now/i.test(p.avail ?? ""),
      vetted: true,
      level: "Intermediate",
      bio: "",
    };
  } catch {
    return null;
  }
}

// Opens "Match to a job" for the cards inside a stored layout
export const LayoutMatch = ({ jobs }: { jobs: FinderJob[] }) => {
  const [talent, setTalent] = useState<FinderTalent | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest<HTMLElement>("[data-tmatch][data-tm]");
      if (button) setTalent(toTalent(button.dataset.tm ?? ""));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div data-board>
      <Modal
        open={!!talent}
        onOpenChange={(open) => !open && setTalent(null)}
        title={talent?.name ?? "Freelancer"}
        hideTitle
      >
        {talent && (
          <MatchDialog talent={talent} jobs={jobs} preset={null} onClose={() => setTalent(null)} />
        )}
      </Modal>
    </div>
  );
};
