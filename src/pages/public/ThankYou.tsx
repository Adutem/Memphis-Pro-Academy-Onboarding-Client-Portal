import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { buttonVariants } from "@/components/form";
import { config } from "@/config";
import { DEFAULT_PATH, INTAKE_COPY } from "@/constants";
import { cn } from "@/lib/utils";

export default function ThankYou() {
  const { state } = useLocation();
  const submitted = state?.submitted === true;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  // Opened directly (bookmark, shared link, pasted URL): there is nothing to thank them for yet
  if (!submitted) return <Navigate to={DEFAULT_PATH} replace />;

  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="space-y-8 rounded-3xl border border-line bg-surface p-8 text-center shadow-2xl shadow-black/40 sm:p-12"
      >
        <div className="space-y-4">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {INTAKE_COPY.successTitle}
          </h1>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {INTAKE_COPY.successMessage}
          </p>
        </div>

        <div className="space-y-3 rounded-2xl border border-line bg-field p-5 text-left">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-2">
            What happens next
          </p>
          <ol className="space-y-2.5 text-sm text-ink/90">
            {INTAKE_COPY.nextSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/25 text-xs font-bold text-brand-2">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {config.homeUrl ? (
          <a
            href={config.homeUrl}
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            Back to home
          </a>
        ) : (
          <Link
            to="/"
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            Back to home
          </Link>
        )}
      </motion.div>
    </div>
  );
}
