import { cva } from "class-variance-authority";

/** Shared shell for text-like inputs so Input, PasswordInput, SelectInput and PhoneInput look identical. */
export const fieldVariants = cva(
  "flex w-full items-center gap-3 rounded-xl border border-line bg-field px-4 transition-all duration-200 hover:border-[#44445f] focus-within:border-brand-2 focus-within:ring-4 focus-within:ring-brand-2/20",
  {
    variants: {
      size: {
        sm: "h-10",
        md: "h-12",
        lg: "h-14",
      },
      invalid: {
        true: "border-danger ring-4 ring-danger/10 hover:border-danger focus-within:border-danger focus-within:ring-danger/20",
        false: "",
      },
      disabled: {
        true: "pointer-events-none opacity-60",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      invalid: false,
      disabled: false,
    },
  },
);

export const fieldInputClassName =
  "h-full w-full min-w-0 border-0 bg-transparent p-0 text-sm text-ink outline-none placeholder:text-muted/70";
