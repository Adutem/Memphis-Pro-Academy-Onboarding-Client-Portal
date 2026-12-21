import { FormGroup, type FormikValidation } from "@/components/form";
import { FormSection } from "./FormSection";

export const PersonalInfoSection = ({ validation }: { validation: FormikValidation }) => (
  <FormSection title="Client intake form">
    <FormGroup type="text" name="firstName" groupLabel="First Name" required validation={validation} autoComplete="given-name" />
    <FormGroup type="text" name="lastName" groupLabel="Last Name" required validation={validation} autoComplete="family-name" />
    <FormGroup type="email" name="email" groupLabel="Email" required validation={validation} autoComplete="email" />
    <FormGroup type="phone" name="phone" groupLabel="Phone" required validation={validation} />
    <FormGroup
      type="text"
      name="address"
      groupLabel="Address"
      required
      validation={validation}
      autoComplete="street-address"
      containerClassName="sm:col-span-2"
    />
    <FormGroup type="text" name="country" groupLabel="Country" required validation={validation} autoComplete="country-name" />
    <FormGroup type="text" name="city" groupLabel="City" required validation={validation} autoComplete="address-level2" />
    <FormGroup type="text" name="state" groupLabel="State" required validation={validation} autoComplete="address-level1" />
    <FormGroup type="text" name="postalCode" groupLabel="Postal code" required validation={validation} autoComplete="postal-code" />
  </FormSection>
);
