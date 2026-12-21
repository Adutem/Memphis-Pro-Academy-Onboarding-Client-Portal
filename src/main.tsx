import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          className: "!rounded-2xl !border !border-[#2b2b40] !bg-[#181824] !text-[#f3f3f8] !shadow-xl",
        }}
      />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
