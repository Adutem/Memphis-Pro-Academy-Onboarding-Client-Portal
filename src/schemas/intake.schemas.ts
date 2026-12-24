import * as yup from "yup";
import {
  EMAIL_REGEX,
  INTAKE_DOCUMENT_FIELDS,
  INTAKE_INTERESTS,
  MAX_FILE_SIZE_BYTES,
  MAX_FILE_SIZE_MB,
  MAX_TOTAL_UPLOAD_BYTES,
  MAX_TOTAL_UPLOAD_MB,
  PHONE_REGEX,
  type IntakeDocumentField,
} from "@/constants";
import { isAcceptedFileType } from "@/helpers/file.helpers";
import type { IntakeFormValues } from "@/interfaces";

const requiredText = (label: string, max = 100) =>
  yup
    .string()
    .trim()
    .required(`Please provide your ${label}`)
    .max(max, `${label.charAt(0).toUpperCase()}${label.slice(1)} is too long`);

const documents = (field: IntakeDocumentField) => {
  const { label, maxFiles } = INTAKE_DOCUMENT_FIELDS[field];
  return yup
    .array()
    .of(yup.mixed<File>().required())
    .min(1, `Please upload your ${label}`)
    .max(maxFiles, `You can upload at most ${maxFiles} files for ${label}`)
    .test("file-type", "Only PNG, JPEG, JPG or PDF files are accepted", (files) =>
      (files ?? []).every((file) => isAcceptedFileType(file)),
    )
    .test("file-size", `Each file must be ${MAX_FILE_SIZE_MB} MB or smaller`, (files) =>
      (files ?? []).every((file) => file.size <= MAX_FILE_SIZE_BYTES),
    );
};

export const intakeSchema: yup.ObjectSchema<IntakeFormValues> = yup
  .object({
    firstName: requiredText("first name"),
    lastName: requiredText("last name"),
    email: yup
      .string()
      .trim()
      .required("Please provide your email")
      .matches(EMAIL_REGEX, "Please provide a valid email")
      .max(254, "Email is too long"),
    phone: yup
      .string()
      .trim()
      .required("Please provide your phone number")
      .matches(PHONE_REGEX, "Please provide a valid phone number")
      .test("digits", "Please provide a valid phone number", (value) => (value ?? "").replace(/\D/g, "").length >= 7),
    address: requiredText("address", 200),
    country: requiredText("country"),
    city: requiredText("city"),
    state: requiredText("state"),
    postalCode: requiredText("postal code", 20),
    creditMonitoringService: requiredText("credit monitoring service"),
    creditMonitoringUsername: requiredText("credit monitoring username", 200),
    creditMonitoringPassword: yup
      .string()
      .required("Please provide your credit monitoring password")
      .max(200, "Credit monitoring password is too long"),
    ssn: yup
      .string()
      .trim()
      .required("Please provide the last 4 digits of your SSN or your secret code")
      .matches(/^\d{4}$/, "Enter the last 4 digits of your SSN or your secret code"),
    equifaxUsername: requiredText("Equifax username", 200),
    equifaxPassword: yup
      .string()
      .required("Please provide your Equifax password")
      .max(200, "Equifax password is too long"),
    transunionUsername: requiredText("TransUnion username", 200),
    transunionPassword: yup
      .string()
      .required("Please provide your TransUnion password")
      .max(200, "TransUnion password is too long"),
    experianUsername: requiredText("Experian username", 200),
    experianPassword: yup
      .string()
      .required("Please provide your Experian password")
      .max(200, "Experian password is too long"),
    interests: yup
      .array()
      .of(yup.string().oneOf([...INTAKE_INTERESTS]).required())
      .min(1, "Please select what you are interested in")
      .required(),
    referredBy: yup.string().trim().max(200, "Referred by is too long").default(""),
    companyWebsite: yup.string().default(""),
    idDocuments: documents("idDocuments").required(),
    proofOfAddress: documents("proofOfAddress").required(),
    ssnPictures: documents("ssnPictures").required(),
  })
  .test(
    "total-size",
    `Your files are too large. Keep the total under ${MAX_TOTAL_UPLOAD_MB} MB.`,
    function (values) {
      const total = (Object.keys(INTAKE_DOCUMENT_FIELDS) as IntakeDocumentField[])
        .flatMap((field) => values?.[field] ?? [])
        .reduce((sum, file) => sum + file.size, 0);
      if (total <= MAX_TOTAL_UPLOAD_BYTES) return true;
      // Show it under the first document field so the user sees it next to the uploads
      return this.createError({
        path: "idDocuments",
        message: `Your files are too large. Keep the total under ${MAX_TOTAL_UPLOAD_MB} MB.`,
      });
    },
  ) as yup.ObjectSchema<IntakeFormValues>;

