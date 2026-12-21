import { Checkbox } from "radix-ui";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckboxOption = { label: string; value: string };

export type CheckboxGroupProps = {
  name: string;
  options: CheckboxOption[];
  value: string[];
  onChange: (value: string[]) => void;
  onBlur?: () => void;
  error?: boolean;
  disabled?: boolean;
  className?: string;
};

export const CheckboxGroup = ({
  name,
  options,
  value,
  onChange,
  onBlur,
  error = false,
  disabled = false,
  className,
}: CheckboxGroupProps) => {
  const toggle = (optionValue: string, checked: boolean) => {
    onChange(checked ? [...value, optionValue] : value.filter((item) => item !== optionValue));
    onBlur?.();
  };

  return (
    <div
      role="group"
      aria-invalid={error}
      className={cn("flex flex-wrap gap-3", className)}
    >
      {options.map((option) => {
        const id = `${name}-${option.value.replace(/\s+/g, "-").toLowerCase()}`;
        const checked = value.includes(option.value);
        return (
          <label
            key={option.value}
            htmlFor={id}
            className={cn(
              "flex min-w-36 cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm font-medium text-gray-800 transition-all hover:border-gray-400",
              checked ? "border-brand bg-brand-soft" : error ? "border-red-400" : "border-gray-300",
              disabled && "pointer-events-none opacity-60",
            )}
          >
            <Checkbox.Root
              id={id}
              name={name}
              value={option.value}
              checked={checked}
              disabled={disabled}
              onCheckedChange={(state) => toggle(option.value, state === true)}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-gray-400 bg-white outline-hidden transition-colors focus-visible:ring-4 focus-visible:ring-brand/25 data-[state=checked]:border-brand data-[state=checked]:bg-brand"
            >
              <Checkbox.Indicator>
                <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
              </Checkbox.Indicator>
            </Checkbox.Root>
            {option.label}
          </label>
        );
      })}
    </div>
  );
};
