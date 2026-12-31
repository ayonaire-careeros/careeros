"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Hook for an error-reporting service; nothing is logged to the console in production
    void error;
  }, [error]);
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div className="max-w-xl">
        <h1 className="text-green text-4xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="text-green/70 mt-4">
          An unexpected error stopped this page loading. Try again, and if it keeps happening let us
          know.
        </p>
        <button
          type="button"
          onClick={reset}
          className="bg-green mt-8 rounded-full px-6 py-3 font-semibold text-white"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
