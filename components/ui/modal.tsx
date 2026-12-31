"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, type ReactNode } from "react";
import { getLenis } from "@/components/animations/smooth-scroll";

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Required for screen readers; set `hideTitle` to keep it visually hidden
  title: string;
  hideTitle?: boolean;
  children: ReactNode;
}

// Dialog with focus trap, Escape to close and scroll lock, from Radix
export const Modal = ({ open, onOpenChange, title, hideTitle, children }: ModalProps) => {
  // The smooth scroller would keep moving the page behind the dialog
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    return () => getLenis()?.start();
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-box" aria-describedby={undefined} data-lenis-prevent>
          <Dialog.Close
            aria-label="Close"
            className="bg-cream focus-visible:ring-green absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-green"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </Dialog.Close>
          <Dialog.Title
            className={hideTitle ? "sr-only" : "text-green mb-4 pr-12 text-2xl font-semibold"}
          >
            {title}
          </Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
