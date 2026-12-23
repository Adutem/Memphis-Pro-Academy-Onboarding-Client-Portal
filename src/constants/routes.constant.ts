import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type PublicRouteType = {
  path: string;
  Element: LazyExoticComponent<ComponentType>;
};

export const DEFAULT_PATH = "/intake-form";
export const THANK_YOU_PATH = "/thank-you";

export const publicPages: PublicRouteType[] = [
  { path: DEFAULT_PATH, Element: lazy(() => import("@/pages/public/IntakeForm")) },
  { path: THANK_YOU_PATH, Element: lazy(() => import("@/pages/public/ThankYou")) },
];
