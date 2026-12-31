"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { api } from "@/lib/api";

export default function DeleteDialog({
  open,
  path,
  title,
  description,
  successMessage,
  onClose,
  onDeleted,
}) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);

    try {
      await api.delete(path);
      onClose();
      toast.success(successMessage);
      onDeleted();
    } catch (err) {
      onClose();
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <ConfirmDialog
      open={open}
      title={title}
      description={description}
      confirmLabel="Delete"
      busyLabel="Deleting..."
      busy={deleting}
      onConfirm={handleDelete}
      onClose={onClose}
    />
  );
}
