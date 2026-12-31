"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/toast";
import { newsletterApi } from "@/lib/api/endpoints/newsletter";
import { newsletterSchema, type NewsletterInput } from "@/schemas/newsletter";

// Footer email signup
export const NewsletterForm = () => {
  const { toast } = useToast();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    try {
      const result = await newsletterApi.subscribeToNewsletter(values);
      if (result.ok) {
        toast(result.message);
        reset();
      } else {
        setServerError(result.message);
      }
    } catch {
      setServerError("Something went wrong. Please try again");
    }
  });

  const error = errors.email?.message ?? serverError;

  return (
    <form onSubmit={onSubmit} noValidate className="mt-[22px] max-w-[300px]">
      <div className="flex h-[50px] rounded-[25px] border border-white/15 bg-white/[0.06] p-1">
        <input
          type="email"
          placeholder="Your email for updates"
          aria-label="Email address"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          autoComplete="email"
          className="min-w-0 flex-1 border-0 bg-transparent px-3.5 text-white outline-none placeholder:text-[#8A8A8A]"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Subscribe"
          className="bg-yellow flex size-[42px] flex-none cursor-pointer items-center justify-center rounded-full disabled:opacity-60"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0B5224"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </button>
      </div>
      {error && (
        <p id="newsletter-error" role="alert" className="m-0 mt-2 text-[13px] text-[#ff9b94]">
          {error}
        </p>
      )}
    </form>
  );
};
