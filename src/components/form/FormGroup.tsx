import type { ChangeEvent, HTMLAttributes, ReactNode } from "react";
import { getIn, type FormikProps } from "formik";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { CheckboxGroup, type CheckboxOption } from "./CheckboxGroup";
import { FileInput } from "./FileInput";
import { Input } from "./Input";
import { PasswordInput } from "./PasswordInput";
import { PhoneInput } from "./PhoneInput";

export type FormikValidation = Pick<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- any Formik form (values differ per form)
  FormikProps<any>,
  "handleChange" | "handleBlur" | "errors" | "touched" | "values" | "setFieldValue" | "setFieldTouched"
>;

interface FormGroupProps {
  type: "text" | "email" | "password" | "phone" | "checkbox-group" | "file";
  name: string;
  validation: FormikValidation;
  groupLabel?: string;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  required?: boolean; // shows an asterisk
  maxLength?: number;
  options?: CheckboxOption[]; // checkbox-group
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  digitsOnly?: boolean; // strips everything but digits as the person types
  hint?: ReactNode;
  containerClassName?: string;
}

export const FormGroup = ({
  type,
  name,
  validation,
  groupLabel,
  placeholder,
  size,
  disabled,
  required,
  maxLength,
  options = [],
  autoComplete,
  inputMode,
  digitsOnly,
  hint,
  containerClassName,
}: FormGroupProps) => {
  const rawValue = getIn(validation.values, name);
  const value = rawValue === undefined || rawValue === null ? "" : rawValue;
  const touched = !!getIn(validation.touched, name);
  const rawError = getIn(validation.errors, name);
  const errorMessage = touched && typeof rawError === "string" ? rawError : undefined;
  const hasError = !!errorMessage;
  const handleTextChange = digitsOnly
    ? (event: ChangeEvent<HTMLInputElement>) => validation.setFieldValue(name, event.target.value.replace(/\D/g, ""))
    : validation.handleChange;
  const markTouched = () => validation.setFieldTouched(name, true, false);

  const renderControl = () => {
    switch (type) {
      case "password":
        return (
          <PasswordInput
            name={name}
            value={String(value)}
            onChange={handleTextChange}
            onBlur={validation.handleBlur}
            placeholder={placeholder}
            disabled={disabled}
            error={hasError}
            maxLength={maxLength}
            autoComplete={autoComplete}
            inputMode={inputMode}
            size={size}
          />
        );
      case "phone":
        return (
          <PhoneInput
            name={name}
            value={String(value)}
            onChange={(phone) => validation.setFieldValue(name, phone)}
            onBlur={markTouched}
            disabled={disabled}
            error={hasError}
          />
        );
      case "checkbox-group":
        return (
          <CheckboxGroup
            name={name}
            options={options}
            value={Array.isArray(value) ? value : []}
            onChange={(next) => validation.setFieldValue(name, next)}
            onBlur={markTouched}
            disabled={disabled}
            error={hasError}
          />
        );
      case "file":
        return (
          <FileInput
            name={name}
            value={Array.isArray(value) ? value : []}
            onChange={(files) => validation.setFieldValue(name, files)}
            onBlur={markTouched}
            hint={typeof hint === "string" ? hint : undefined}
            disabled={disabled}
            error={hasError}
          />
        );
      default:
        return (
          <Input
            name={name}
            type={type}
            value={String(value)}
            onChange={handleTextChange}
            onBlur={validation.handleBlur}
            placeholder={placeholder}
            disabled={disabled}
            error={hasError}
            maxLength={maxLength}
            autoComplete={autoComplete}
            inputMode={inputMode}
            size={size}
          />
        );
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {groupLabel && (
        <label htmlFor={name} className="text-sm font-semibold text-ink">
          {groupLabel}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      {renderControl()}
      {hint && type !== "file" && <p className="text-xs text-muted">{hint}</p>}
      {errorMessage && (
        <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <CircleAlert className="h-3.5 w-3.5 shrink-0" />
          {errorMessage}
        </p>
      )}
    </div>
  );
};
