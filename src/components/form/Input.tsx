import type { ChangeEventHandler, FocusEventHandler, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { fieldInputClassName, fieldVariants } from "./field.styles";

export type InputProps = {
  name?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  error?: boolean;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  size?: "sm" | "md" | "lg";
  className?: string;
};

export const Input = ({
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  type = "text",
  disabled = false,
  error = false,
  maxLength,
  autoComplete,
  inputMode,
  size,
  className,
}: InputProps) => {
  return (
    <div className={cn(fieldVariants({ size, invalid: error, disabled }), className)}>
      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error}
        className={fieldInputClassName}
      />
    </div>
  );
};
