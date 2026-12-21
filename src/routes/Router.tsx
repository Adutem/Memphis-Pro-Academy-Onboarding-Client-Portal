import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { PageLoader } from "@/components/feedback";
import { DEFAULT_PATH, publicPages } from "@/constants";
import { PublicLayout } from "@/layouts";

const NotFound = lazy(() => import("@/pages/public/NotFound"));

export const Router = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Navigate to={DEFAULT_PATH} replace />} />
        {publicPages.map(({ path, Element }) => (
          <Route key={path} path={path} element={<Element />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </Suspense>
);
