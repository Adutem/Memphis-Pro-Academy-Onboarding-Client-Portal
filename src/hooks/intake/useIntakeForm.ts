import { useEffect } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { IntakeApiService } from "@/apis";
import { THANK_YOU_PATH } from "@/constants";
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
  equifaxUsername: "",
  equifaxPassword: "",
  transunionUsername: "",
  transunionPassword: "",
  experianUsername: "",
  experianPassword: "",
  interests: [],
  referredBy: "",
  companyWebsite: "",
  idDocuments: [],
  proofOfAddress: [],
  ssnPictures: [],
};

export const useIntakeForm = () => {
  const navigate = useNavigate();
  const intakeService = IntakeApiService.getInstance();

  const validation = useFormik<IntakeFormValues>({
    initialValues,
    validationSchema: intakeSchema,
    onSubmit: async (values, helpers) => {
      try {
        await intakeService.submitIntake(buildIntakeFormData(values));
        helpers.resetForm();
        // The state flag lets the thank-you page tell a real submission from someone opening the URL directly
        navigate(THANK_YOU_PATH, { replace: true, state: { submitted: true } });
      } catch (error) {
        const { message, errors } = getApiRejection(error);
        if (errors) {
          // Field errors from the API: show them under the matching inputs
          helpers.setTouched(
            Object.fromEntries(Object.keys(errors).map((key) => [key, true])),
            false,
          );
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
    const firstInvalid = document.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    );
    firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
    firstInvalid?.focus({ preventScroll: true });
  }, [isSubmitting, isValid, submitCount]);

  return { validation };
};
