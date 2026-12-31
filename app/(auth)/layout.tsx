import Link from "@/components/ui/link";
import { LogoMark } from "@/components/ui/logo-mark";
import { ToastProvider } from "@/components/ui/toast";

// Plain frame for log in and sign up: logo, a way back and soft background shapes
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="auth-bg" aria-hidden="true">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
      </div>
      <header className="flex items-center justify-between px-[clamp(18px,4vw,48px)] py-[22px]">
        <Link
          href="/"
          aria-label="Cavaliers OS home"
          className="text-green flex items-center gap-2.5 text-[21px] font-medium"
        >
          <LogoMark width={36} />
          <span>cavaliers os</span>
        </Link>
        <Link href="/" className="text-green flex items-center gap-1.5 text-[14.5px] font-semibold">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>{" "}
          Back to website
        </Link>
      </header>
      <main id="main" className="flex justify-center px-4 pt-2.5 pb-[50px]">
        {children}
      </main>
    </ToastProvider>
  );
}
