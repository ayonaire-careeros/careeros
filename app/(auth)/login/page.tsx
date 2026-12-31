import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AuthCard } from "@/components/auth/auth-card";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Log in or create an account",
    description:
      "Log in to Cavaliers OS or create one account for your career and any organisation workspaces.",
    path: "/login",
  }),
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <AuthCard />;
}
