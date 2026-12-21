import type { ApiRejection } from "@/interfaces";

/** Message from a rejection normalised by errorInterceptor (or any thrown value). */
export const getErrorMessage = (error: unknown): string =>
  typeof error === "object" && error !== null && "message" in error
    ? String((error as { message: unknown }).message)
    : "Something went wrong, please try again";

/** Message plus field errors (`errors` from the API envelope) for form-backed requests. */
export const getApiRejection = (error: unknown): ApiRejection => {
  const errors =
    typeof error === "object" && error !== null && "errors" in error
      ? ((error as { errors: Record<string, string> | null }).errors ?? null)
      : null;
  return { message: getErrorMessage(error), errors };
};
