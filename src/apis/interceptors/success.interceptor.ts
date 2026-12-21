import type { AxiosResponse } from "axios";

export const successInterceptor = <T>(response: AxiosResponse<T>): T => response.data;
