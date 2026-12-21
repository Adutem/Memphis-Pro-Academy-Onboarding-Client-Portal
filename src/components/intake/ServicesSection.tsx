import { FormGroup, type FormikValidation } from "@/components/form";
import { INTAKE_INTEREST_OPTIONS } from "@/constants";
import { FormSection } from "./FormSection";

export const ServicesSection = ({ validation }: { validation: FormikValidation }) => (
  <FormSection title="How can we help?">
    <FormGroup
      type="checkbox-group"
      name="interests"
      groupLabel="What are you interested in?"
      required
      options={INTAKE_INTEREST_OPTIONS}
      validation={validation}
      containerClassName="sm:col-span-2"
    />
    <FormGroup
      type="text"
      name="referredBy"
      groupLabel="Referred by:"
      validation={validation}
      hint="Put N/A if not available."
      containerClassName="sm:col-span-2"
    />
  </FormSection>
);
