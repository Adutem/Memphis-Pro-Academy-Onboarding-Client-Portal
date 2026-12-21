import { FormGroup, type FormikValidation } from "@/components/form";
import { INTAKE_DOCUMENT_FIELDS, MAX_FILE_SIZE_MB, type IntakeDocumentField } from "@/constants";
import { FormSection } from "./FormSection";

export const DocumentsSection = ({ validation }: { validation: FormikValidation }) => (
  <FormSection
    title="Documents"
    description={`Upload clear photos or scans. Each file can be up to ${MAX_FILE_SIZE_MB} MB.`}
  >
    {(Object.keys(INTAKE_DOCUMENT_FIELDS) as IntakeDocumentField[]).map((field) => (
      <FormGroup
        key={field}
        type="file"
        name={field}
        groupLabel={INTAKE_DOCUMENT_FIELDS[field].label}
        hint={INTAKE_DOCUMENT_FIELDS[field].hint}
        required
        validation={validation}
        containerClassName="sm:col-span-2"
      />
    ))}
  </FormSection>
);
