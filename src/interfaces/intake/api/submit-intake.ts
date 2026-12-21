import type { ApiMessageRes } from "../../api-response";
import type { IntakeFormValues } from "../store";

/** Sent as multipart/form-data (see `buildIntakeFormData`). */
export type SubmitIntakeBody = IntakeFormValues;

export type SubmitIntakeRes = ApiMessageRes;
