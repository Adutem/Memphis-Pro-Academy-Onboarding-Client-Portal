import { useEffect, useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import { IntakeApiService } from "@/apis";
import { buildIntakeFormData, getApiRejection } from "@/helpers";
import type { IntakeFormValues } from "@/interfaces";
import { intakeSchema } from "@/schemas";

const initialValues: IntakeFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  country: "United States",
  city: "",
  state: "",
  postalCode: "",
  creditMonitoringService: "",
  creditMonitoringUsername: "",
  creditMonitoringPassword: "",
  ssn: "",
  interests: [],
  referredBy: "",
  companyWebsite: "",
  idDocuments: [],
  proofOfAddress: [],
  ssnPictures: [],
};

export const useIntakeForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const intakeService = IntakeApiService.getInstance();

  const validation = useFormik<IntakeFormValues>({
    initialValues,
    validationSchema: intakeSchema,
    onSubmit: async (values, helpers) => {
      try {
        const res = await intakeService.submitIntake(buildIntakeFormData(values));
        toast.success(res.message);
        helpers.resetForm();
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        const { message, errors } = getApiRejection(error);
        if (errors) {
          // Field errors from the API: show them under the matching inputs
          helpers.setTouched(Object.fromEntries(Object.keys(errors).map((key) => [key, true])), false);
          helpers.setErrors(errors);
        }
        toast.error(message);
      }
    },
  });

  // After a failed submit attempt, bring the first invalid field into view
  const { isSubmitting, isValid, submitCount } = validation;
  useEffect(() => {
    if (isSubmitting || isValid || submitCount === 0) return;
    const firstInvalid = document.querySelector<HTMLElement>('[aria-invalid="true"]');
    firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
    firstInvalid?.focus({ preventScroll: true });
  }, [isSubmitting, isValid, submitCount]);

  const startAnother = () => setSubmitted(false);

  return { validation, submitted, startAnother };
};
