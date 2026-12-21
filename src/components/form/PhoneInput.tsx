import ReactPhoneInputModule from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { cn } from "@/lib/utils";

// The package is CommonJS (`exports.default`), so depending on the bundler the import is the module object, not the component
const ReactPhoneInput = (
  "default" in ReactPhoneInputModule ? (ReactPhoneInputModule as { default: typeof ReactPhoneInputModule }).default : ReactPhoneInputModule
) as typeof ReactPhoneInputModule;

export type PhoneInputProps = {
  name?: string;
  /** E.164-style value with a leading "+", or "" */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: boolean;
  disabled?: boolean;
  defaultCountry?: string;
  className?: string;
};

export const PhoneInput = ({
  name,
  value,
  onChange,
  onBlur,
  error = false,
  disabled = false,
  defaultCountry = "us",
  className,
}: PhoneInputProps) => {
  return (
    <ReactPhoneInput
      country={defaultCountry}
      value={value.replace(/^\+/, "")}
      onChange={(digits) => onChange(digits ? `+${digits}` : "")}
      onBlur={onBlur}
      disabled={disabled}
      enableSearch
      inputProps={{ name, id: name, "aria-invalid": error, autoComplete: "tel" }}
      containerClass={cn("phone-field", error && "phone-field--invalid", className)}
    />
  );
};
