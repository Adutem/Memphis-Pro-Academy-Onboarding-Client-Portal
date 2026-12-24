import type { INTAKE_INTERESTS, IntakeDocumentField } from "@/constants";

export type IntakeInterest = (typeof INTAKE_INTERESTS)[number];

/** Everything the intake form holds. Text values are strings, documents are `File[]`. */
export type IntakeFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  country: string;
  city: string;
  state: string;
  postalCode: string;
  creditMonitoringService: string;
  creditMonitoringUsername: string;
  creditMonitoringPassword: string;
  ssn: string;
  equifaxUsername: string;
  equifaxPassword: string;
  transunionUsername: string;
  transunionPassword: string;
  experianUsername: string;
  experianPassword: string;
  interests: IntakeInterest[];
  referredBy: string;
  /** Honeypot: stays empty for real people */
  companyWebsite: string;
} & Record<IntakeDocumentField, File[]>;
