import { BackToTop } from "@/components/animations/back-to-top";
import { BalanceGrids } from "@/components/animations/balance-grids";
import { CardTilt } from "@/components/animations/card-tilt";
import { PageLoader } from "@/components/animations/page-loader";
import { PageVeil } from "@/components/animations/page-veil";
import { PauseOffscreen } from "@/components/animations/pause-offscreen";
import { ScrollEffects } from "@/components/animations/scroll-effects";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { RouteFooter } from "@/components/layout/route-footer";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ToastProvider } from "@/components/ui/toast";

// Shared frame for every public page: page-level effects, header, content, footer
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <PageLoader />
      <ScrollProgress />
      <SmoothScroll />
      <CardTilt />
      <BalanceGrids />
      <PageVeil />
      <ScrollEffects />
      <PauseOffscreen />
      <a
        href="#main"
        className="focus:bg-yellow focus:text-green sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:px-5 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <RouteFooter home={<SiteFooter home />} inner={<SiteFooter />} />
      <BackToTop />
    </ToastProvider>
  );
}
