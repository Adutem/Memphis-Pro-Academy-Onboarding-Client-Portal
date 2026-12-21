export interface ApiSuccessResponse {
  success: boolean;
  status: number;
}

export interface ApiMessageRes extends ApiSuccessResponse {
  data: null;
  message: string;
}

/** What `getApiRejection` returns for a failed request. */
export interface ApiRejection {
  message: string;
  errors: Record<string, string> | null;
}
