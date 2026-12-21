import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type PublicRouteType = {
  path: string;
  Element: LazyExoticComponent<ComponentType>;
};

export const DEFAULT_PATH = "/intake-form";

export const publicPages: PublicRouteType[] = [
  { path: "/intake-form", Element: lazy(() => import("@/pages/public/IntakeForm")) },
];
