"use client";

import { useEffect } from "react";
import Sheet from "@/components/ui/Sheet";
import Sidebar from "./Sidebar";

export default function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", onClose);
    return () => desktop.removeEventListener("change", onClose);
  }, [open, onClose]);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      label="Navigation menu"
      closeLabel="Close menu"
    >
      <Sidebar onNavigate={onClose} />
    </Sheet>
  );
}
