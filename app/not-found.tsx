import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/layout/site-footer";
import { ToastProvider } from "@/components/ui/toast";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <ToastProvider>
      <SiteHeader />
      <main id="main" className="grid min-h-[70vh] place-items-center px-6 pt-32 pb-20 text-center">
        <div className="max-w-xl">
          <p className="text-green/70 text-sm font-semibold tracking-widest">404</p>
          <h1 className="text-green mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            This page could not be found
          </h1>
          <p className="text-green/70 mt-4">
            The link may be old or mistyped. Head back home or browse open roles and talent.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/jobs" variant="outline">
              Browse jobs
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </ToastProvider>
  );
}
