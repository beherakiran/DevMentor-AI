"use client";

import { useEffect, useRef } from "react";
import { X } from "@/components/icons";
import Button from "./Button";

export default function Sheet({ open, onClose, label, closeLabel, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) dialogRef.current.showModal();
    else dialogRef.current.close();
  }, [open]);

  function handleClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={onClose}
      onClick={handleClick}
      className="m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white text-slate-900 shadow-xl backdrop:bg-slate-900/40"
    >
      {children}
      <div className="absolute top-3 right-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label={closeLabel}
        >
          <X />
        </Button>
      </div>
    </dialog>
  );
}
