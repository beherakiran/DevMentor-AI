"use client";

import { ToastContainer } from "react-toastify";
import {
  CircleAlert,
  CircleCheck,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "@/components/icons";

const icons = {
  success: <CircleCheck className="text-green-600" />,
  error: <CircleAlert className="text-red-600" />,
  warning: <TriangleAlert className="text-amber-600" />,
  info: <Info className="text-blue-600" />,
};

function toastIcon({ type, isLoading }) {
  if (isLoading) {
    return (
      <LoaderCircle className="animate-spin text-blue-600 motion-reduce:animate-none" />
    );
  }
  return icons[type];
}

export default function Toaster() {
  return (
    <ToastContainer
      position="bottom-right"
      autoClose={4000}
      hideProgressBar
      limit={3}
      icon={toastIcon}
      toastClassName="border border-slate-200 text-sm"
      style={{
        "--toastify-font-family": "var(--font-geist-sans)",
        "--toastify-text-color-light": "var(--color-slate-900)",
        "--toastify-toast-bd-radius": "var(--radius-xl)",
        "--toastify-toast-min-height": "56px",
      }}
    />
  );
}
