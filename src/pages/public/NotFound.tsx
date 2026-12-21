import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/form";
import { DEFAULT_PATH } from "@/constants";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-5 py-24 text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="text-xl font-semibold text-gray-900">Page not found</h1>
      <p className="text-sm text-gray-600">The page you are looking for does not exist.</p>
      <Link to={DEFAULT_PATH} className={buttonVariants({ variant: "primary" })}>
        Go to the intake form
      </Link>
    </div>
  );
}
