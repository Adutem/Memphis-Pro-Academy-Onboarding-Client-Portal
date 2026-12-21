import { cva } from "class-variance-authority";

/** Shared shell for text-like inputs so Input, PasswordInput and PhoneInput look identical. */
export const fieldVariants = cva(
  "flex w-full items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 transition-all duration-200 hover:border-gray-400 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15",
  {
    variants: {
      size: {
        sm: "h-10",
        md: "h-12",
        lg: "h-14",
      },
      invalid: {
        true: "border-red-400 ring-4 ring-red-500/10 hover:border-red-400 focus-within:border-red-400 focus-within:ring-red-500/15",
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
  "h-full w-full min-w-0 border-0 bg-transparent p-0 text-sm text-gray-900 outline-none placeholder:text-gray-400";
