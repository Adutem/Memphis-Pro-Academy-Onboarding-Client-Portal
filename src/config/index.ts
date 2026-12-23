export const config = {
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  creditReportUrl: import.meta.env.VITE_CREDIT_REPORT_URL as string | undefined,
  /** Where "Back to home" on the thank-you page goes (the main website). Falls back to the app start page. */
  homeUrl: import.meta.env.VITE_HOME_URL as string | undefined,
  bookingUrl: import.meta.env.VITE_BOOKING_URL as string | undefined,
};
