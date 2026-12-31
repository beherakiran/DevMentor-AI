import DeleteDialog from "@/components/dashboard/DeleteDialog";

export default function DeleteDocumentDialog({ item, onClose, onDeleted }) {
  return (
    <DeleteDialog
      open={item !== null}
      path={`/api/documents/${item?._id}`}
      title="Delete this document?"
      description={`"${item?.title}" will be permanently deleted. You can't undo this.`}
      successMessage={`"${item?.title}" deleted.`}
      onClose={onClose}
      onDeleted={onDeleted}
    />
  );
}
