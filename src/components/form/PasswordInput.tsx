import { useState, type ChangeEventHandler, type FocusEventHandler, type HTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { fieldInputClassName, fieldVariants } from "./field.styles";

export type PasswordInputProps = {
  name?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  size?: "sm" | "md" | "lg";
  className?: string;
};

/** Masked by default (SSN and credit monitoring password), with a show/hide toggle. */
export const PasswordInput = ({
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  error = false,
  maxLength,
  autoComplete = "off",
  inputMode,
  size,
  className,
}: PasswordInputProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className={cn(fieldVariants({ size, invalid: error, disabled }), className)}>
      <input
        id={name}
        name={name}
        type={visible ? "text" : "password"}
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
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide value" : "Show value"}
        className="cursor-pointer rounded-md p-1 text-muted transition-colors hover:text-ink"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
};
