import type { SubmitIntakeRes } from "@/interfaces";
import { INTAKE_URLS } from "../endpoints";
import { ApiService } from "./api.service";

export class IntakeApiService {
  private static instance: IntakeApiService;
  private readonly apiService: ApiService;
  private readonly urls: typeof INTAKE_URLS = INTAKE_URLS;

  private constructor() {
    this.apiService = new ApiService("intake");
  }

  static getInstance() {
    if (!this.instance) this.instance = new IntakeApiService();
    return this.instance;
  }

  submitIntake = (data: FormData) => {
    return this.apiService.postWithFile<SubmitIntakeRes>(this.urls.SUBMIT, data);
  };
}
