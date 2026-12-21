import { Suspense } from "react";
import { GraduationCap } from "lucide-react";
import { Outlet } from "react-router-dom";
import { PageLoader } from "@/components/feedback";
import { INTAKE_COPY } from "@/constants";

export const PublicLayout = () => (
  <div className="flex min-h-screen flex-col">
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-4xl items-center gap-3 px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-accent-gold">
          <GraduationCap className="h-5 w-5" />
        </span>
        <span className="text-base font-bold tracking-tight text-brand-2">{INTAKE_COPY.brand}</span>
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
