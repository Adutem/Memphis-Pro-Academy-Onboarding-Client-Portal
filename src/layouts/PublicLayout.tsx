import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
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

    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-8">
        <div className="grid gap-5 text-sm sm:grid-cols-3">
          <a
            href={`mailto:${INTAKE_COPY.contact.email}`}
            className="flex items-start gap-3 text-muted transition-colors hover:text-white"
          >
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" />
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink">Email</span>
              {INTAKE_COPY.contact.email}
            </span>
          </a>
          <a
            href={INTAKE_COPY.contact.phoneHref}
            className="flex items-start gap-3 text-muted transition-colors hover:text-white"
          >
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" />
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink">Phone</span>
              {INTAKE_COPY.contact.phoneDisplay}
            </span>
          </a>
          <a
            href={INTAKE_COPY.contact.addressMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-muted transition-colors hover:text-white"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" />
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink">Address</span>
              {INTAKE_COPY.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </a>
        </div>

        <p className="border-t border-line pt-5 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} {INTAKE_COPY.brand}. All Rights Reserved.
        </p>
      </div>
    </footer>
  </div>
);
