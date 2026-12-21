import type { AxiosError } from "axios";

type ServerError = {
  message?: string;
  errors?: Record<string, string>;
};

export type NormalizedApiError = {
  message: string;
  errors: Record<string, string> | null;
  status?: number;
  code?: string;
};

export const errorInterceptor = (error: AxiosError<ServerError>) => {
  let message: string;
  let status: number | undefined;
  const errors = error.response?.data?.errors ?? null;

  if (error.response) {
    status = error.response.status;
    message = error.response.data?.message || error.message || "An error occurred";

    if (status >= 500 && !error.response.data?.message) {
      message = "Something went wrong on our end. Please try again later.";
    }
  } else if (error.request) {
    if (error.code === "ECONNABORTED") {
      message = "Request timeout: the server took too long to respond.";
    } else {
      message = "Network error: please check your internet connection and try again.";
    }
  } else {
    message = error.message || "An error occurred";
  }

  const normalized: NormalizedApiError = { message, errors, status, code: error.code };
  return Promise.reject(normalized);
};
