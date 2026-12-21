import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 outline-hidden focus-visible:ring-4 focus-visible:ring-brand-2/30 disabled:pointer-events-none disabled:opacity-55 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand-gradient text-brand-foreground shadow-lg shadow-brand/30 hover:brightness-110",
        accent: "border border-accent-gold/40 bg-accent-gold/10 text-accent-gold hover:bg-accent-gold/20",
        outline: "border border-line bg-field text-ink hover:border-brand-2/60 hover:bg-[#20202f]",
        ghost: "text-muted hover:bg-field hover:text-ink",
        link: "h-auto rounded-md px-0 text-brand-2 underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
