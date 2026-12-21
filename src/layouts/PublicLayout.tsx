import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import logoMark from "@/assets/logo-mark.png";
import { PageLoader } from "@/components/feedback";
import { INTAKE_COPY } from "@/constants";

export const PublicLayout = () => (
  <div className="flex min-h-screen flex-col">
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-[72px] max-w-4xl items-center gap-3 px-5">
        <img src={logoMark} alt="" className="h-11 w-11 mix-blend-lighten" />
        <span className="text-base font-extrabold uppercase tracking-wide text-white">
          Memphis Pro <span className="text-brand-2">Academy</span>
        </span>
      </div>
    </header>

    <main className="flex-1">
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </main>

    <footer className="border-t border-line bg-surface py-6 text-center text-xs text-muted">
      &copy; {new Date().getFullYear()} {INTAKE_COPY.brand}. All Rights Reserved.
    </footer>
  </div>
);
