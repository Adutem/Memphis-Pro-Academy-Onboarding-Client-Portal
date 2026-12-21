import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/form";
import { INTAKE_COPY } from "@/constants";

export const SuccessCard = ({ onReset }: { onReset: () => void }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col items-center gap-4 py-10 text-center"
  >
    <CheckCircle2 className="h-14 w-14 text-emerald-500" />
    <h2 className="text-2xl font-bold text-brand">{INTAKE_COPY.successTitle}</h2>
    <p className="max-w-md text-sm leading-relaxed text-gray-600">{INTAKE_COPY.successMessage}</p>
    <Button variant="outline" onClick={onReset}>
      Submit another form
    </Button>
  </motion.div>
);
