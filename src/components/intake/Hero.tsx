import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import { buttonVariants } from "@/components/form";
import { config } from "@/config";
import { INTAKE_COPY } from "@/constants";
import { cn } from "@/lib/utils";


export const Hero = () => (
  <section className="relative isolate overflow-hidden border-b border-line/60">
    {/* Background photo, faded to the page color on the left so the text stays readable */}
    <img src={heroImage} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-right lg:object-[70%_center]" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-app-bg/90 via-app-bg/45 to-transparent lg:from-app-bg lg:via-app-bg/55 lg:to-app-bg/10" />
    {/* Mobile only: the text runs over the lights, so darken from the headline down to the buttons */}
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-30% via-app-bg/65 via-55% to-app-bg/85 lg:hidden" />
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-app-bg to-transparent" />

    <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="space-y-6"
      >
        <h1 className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-4xl">
          Build the
          <span className="text-gradient-brand my-1 block text-6xl leading-[0.95] sm:text-7xl">
            <span className="block">Financial</span>
            <span className="block">Foundation</span>
          </span>
          For your next move
        </h1>

        <div className="h-px w-40 bg-linear-to-r from-accent-gold to-transparent" />

        <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">{INTAKE_COPY.heroText}</p>

        <ul className="grid max-w-md grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink/90">
          {INTAKE_COPY.heroPoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
              {point}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#intake"
            className={cn(
              buttonVariants({ size: "md" }),
              "bg-linear-to-r from-brand to-[#d946ef] text-xs uppercase shadow-[0_0_28px_rgb(168_85_247/0.45)]",
            )}
          >
            Start your file
            <ArrowDown />
          </a>
          {config.bookingUrl && (
            <a
              href={config.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "accent", size: "md" }), "text-xs uppercase")}
            >
              Book a consultation
              <ArrowRight />
            </a>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="hidden text-center lg:block"
      >
        <p className="font-serif-display text-6xl font-semibold uppercase leading-[1.05] text-transparent bg-linear-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text drop-shadow-[0_4px_24px_rgb(0_0_0/0.7)] xl:text-7xl">
          Memphis
          <br />
          Pro
          <br />
          Academy
        </p>
        <div className="mt-5 flex items-center justify-center gap-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-accent-gold">
          <span className="h-px w-10 bg-accent-gold/60" />
          {INTAKE_COPY.heroTagline}
          <span className="h-px w-10 bg-accent-gold/60" />
        </div>
      </motion.div>
    </div>
  </section>
);
