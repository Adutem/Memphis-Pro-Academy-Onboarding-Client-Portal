import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormSectionProps {
  title: string;
  description?: ReactNode;
  className?: string;
}

export const FormSection = ({ title, description, className, children }: PropsWithChildren<FormSectionProps>) => (
  <section className={cn("space-y-5", className)}>
    <div className="space-y-2">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{title}</h2>
      {description && <div className="text-sm leading-relaxed text-gray-600">{description}</div>}
    </div>
    <div className="grid gap-5 sm:grid-cols-2">{children}</div>
  </section>
);
