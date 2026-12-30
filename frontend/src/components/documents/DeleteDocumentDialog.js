"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { api } from "@/lib/api";

export default function DeleteDocumentDialog({ item, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);

    try {
      await api.delete(`/api/documents/${item._id}`);
      onClose();
      toast.success(`"${item.title}" deleted.`);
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
      open={item !== null}
      title="Delete this document?"
      description={`"${item?.title}" will be permanently deleted. You can't undo this.`}
      confirmLabel="Delete"
      busyLabel="Deleting..."
      busy={deleting}
      onConfirm={handleDelete}
      onClose={onClose}
    />
  );
}
