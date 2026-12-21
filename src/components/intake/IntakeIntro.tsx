import { motion } from "framer-motion";
import { INTAKE_COPY } from "@/constants";

export const IntakeIntro = () => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="space-y-4 text-center"
  >
    <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent-gold">{INTAKE_COPY.eyebrow}</p>
    <h1 className="text-4xl font-bold tracking-tight text-brand sm:text-5xl">{INTAKE_COPY.title}</h1>
    <div className="mx-auto max-w-xl space-y-1 text-base text-gray-600">
      {INTAKE_COPY.intro.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  </motion.div>
);
