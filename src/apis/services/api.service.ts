import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { config } from "@/config";
import { errorInterceptor, successInterceptor } from "../interceptors";

export class ApiService {
  private readonly apiClient: AxiosInstance;

  constructor(route: string) {
    this.apiClient = axios.create({
      baseURL: `${config.baseUrl}/${route}`,
      maxRedirects: 5,
      timeout: 15000,
      headers: { "Content-Type": "application/json" },
    });
    this.apiClient.interceptors.response.use(successInterceptor, errorInterceptor);
  }

  get = <ResData>(url: string, configs?: AxiosRequestConfig) => {
    return this.apiClient.get<ResData, ResData>(url, configs);
  };

  post = <ReqData, ResData>(url: string, data?: ReqData, configs?: AxiosRequestConfig) => {
    return this.apiClient.post<ResData, ResData, ReqData>(url, data, configs);
  };

  /** multipart/form-data upload. Longer timeout: the request can carry several MB of documents. */
  postWithFile = <ResData>(url: string, data: FormData, configs?: AxiosRequestConfig) => {
    return this.apiClient.post<ResData, ResData, FormData>(url, data, {
      timeout: 120000,
      ...configs,
      headers: { "Content-Type": "multipart/form-data", ...configs?.headers },
    });
  };
}
