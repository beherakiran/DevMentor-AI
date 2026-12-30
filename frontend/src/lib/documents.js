const MAX_SIZE_MB = 10;

export function validatePdf(file) {
  if (file.type !== "application/pdf") return "Only PDF files are allowed.";
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `PDF must be smaller than ${MAX_SIZE_MB} MB.`;
  }
  return null;
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { dateStyle: "medium" });
}

export function formatPages(count) {
  return `${count} ${count === 1 ? "page" : "pages"}`;
}
