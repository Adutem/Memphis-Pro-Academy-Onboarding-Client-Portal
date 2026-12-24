import { INTAKE_DOCUMENT_FIELDS, type IntakeDocumentField } from "@/constants";
import type { IntakeFormValues } from "@/interfaces";

/** Builds the multipart body: text fields, repeated `interests`, then one entry per document. */
export const buildIntakeFormData = (values: IntakeFormValues): FormData => {
  const formData = new FormData();
  const documentFields = Object.keys(INTAKE_DOCUMENT_FIELDS) as IntakeDocumentField[];

  for (const [key, value] of Object.entries(values)) {
    if (documentFields.includes(key as IntakeDocumentField)) continue;
    if (Array.isArray(value)) value.forEach((item) => formData.append(key, item));
    else formData.append(key, typeof value === "string" ? value.trim() : String(value));
  }
  // Passwords may start or end with a space, so send the raw value instead of the trimmed one
  for (const key of ["creditMonitoringPassword", "equifaxPassword", "transunionPassword", "experianPassword"] as const) {
    formData.set(key, values[key]);
  }

  for (const field of documentFields) {
    values[field].forEach((file) => formData.append(field, file, file.name));
  }

  return formData;
};
