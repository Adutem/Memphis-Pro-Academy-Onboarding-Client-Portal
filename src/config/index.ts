export const config = {
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  intakeVideoUrl: import.meta.env.VITE_INTAKE_VIDEO_URL as string | undefined,
  creditReportUrl: import.meta.env.VITE_CREDIT_REPORT_URL as string | undefined,
};
