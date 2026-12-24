export const INTAKE_INTERESTS = ["House", "Funding", "Car", "Credit Rebuilt"] as const;

export const INTAKE_INTEREST_OPTIONS = INTAKE_INTERESTS.map((value) => ({
  label: value,
  value,
}));

export const ACCEPTED_FILE_TYPES = ["image/png", "image/jpeg", "application/pdf"] as const;
export const ACCEPTED_FILE_EXTENSIONS = ".png,.jpg,.jpeg,.pdf";
export const MAX_FILE_SIZE_MB = 5;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_TOTAL_UPLOAD_MB = 20; // keeps the email under the mailbox attachment limit
export const MAX_TOTAL_UPLOAD_BYTES = MAX_TOTAL_UPLOAD_MB * 1024 * 1024;

/** Document fields. `name` is both the form value key and the multipart field the API expects. */
export const INTAKE_DOCUMENT_FIELDS = {
  idDocuments: { label: "ID", maxFiles: 5, hint: "PNG, JPEG, JPG or PDF (max 5 files)" },
  proofOfAddress: { label: "Proof of Address", maxFiles: 3, hint: "PDF, PNG, JPEG or JPG (max 3 files)" },
  ssnPictures: { label: "Picture of SSN", maxFiles: 4, hint: "PNG, PDF, JPEG or JPG (max 4 files)" },
} as const;

export type IntakeDocumentField = keyof typeof INTAKE_DOCUMENT_FIELDS;

/** Bureau sites the client signs in to. Each one gets its own login section in the form. */
export const BUREAU_LOGINS = {
  equifax: {
    title: "Equifax login",
    name: "Equifax",
    url: "https://my.equifax.com",
    linkLabel: "Open my.equifax.com",
    notice:
      "Sign in to your Equifax account at my.equifax.com and provide your login details so we can review your Equifax report.",
    usernameField: "equifaxUsername",
    passwordField: "equifaxPassword",
  },
  transunion: {
    title: "TransUnion login",
    name: "TransUnion",
    url: "https://service.transunion.com",
    linkLabel: "Open service.transunion.com",
    notice:
      "Sign in to your TransUnion account at service.transunion.com and provide your login details so we can review your TransUnion report.",
    usernameField: "transunionUsername",
    passwordField: "transunionPassword",
  },
  experian: {
    title: "Experian login",
    name: "Experian",
    url: "https://www.experian.com",
    linkLabel: "Open experian.com",
    notice:
      "Sign in to your Experian account at experian.com and provide your login details so we can review your Experian report.",
    usernameField: "experianUsername",
    passwordField: "experianPassword",
  },
} as const;

export type BureauKey = keyof typeof BUREAU_LOGINS;

/** Page copy lives here so it can be edited without touching components. */
export const INTAKE_COPY = {
  brand: "Memphis Pro Academy",
  contact: {
    email: "info@memphisproacademy.com",
    phoneDisplay: "(901) 502-2500",
    phoneHref: "tel:+19015022500",
    addressLines: ["3292 Winbrook Dr", "Memphis, TN 38116"],
    addressMapUrl: "https://www.google.com/maps/search/?api=1&query=3292+Winbrook+Dr+Memphis+TN+38116",
  },
  heroText:
    "From homeownership to entrepreneurship, Memphis Pro Academy provides personalized financial education, strategic guidance, and readiness planning to help you move forward with clarity and confidence.",
  heroPoints: ["Financial Strategy", "Business Readiness", "Homebuyer Readiness", "Credit Education", "Financial Education"],
  heroTagline: "Empowering your next move",
  eyebrow: "Intake Form",
  title: "Start your file.",
  intro: [
    "Complete the intake form below so we can process your file and begin building your dispute package.",
    "Have your documents ready before you begin.",
  ],
  creditReportNotice:
    "Before submitting this form, please pull your full 3-bureau credit report using one of the trusted options below and provide your login details so we can review your report accurately.",
  creditReportCta: "Get Your 3-Bureau Credit Report",
  successTitle: "Thank you, we received your file.",
  successMessage:
    "Your intake form was submitted successfully. Our team will review your information and reach out to you shortly.",
  nextSteps: [
    "We review your information and documents.",
    "A team member contacts you with the next steps.",
    "We begin building your custom plan.",
  ],
} as const;
