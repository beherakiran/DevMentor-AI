import Select from "@/components/ui/Select";

export default function DocumentFilter({ documents, value, onChange }) {
  return (
    <div className="sm:w-64">
      <label htmlFor="filter-document" className="sr-only">
        Filter by document
      </label>
      <Select
        id="filter-document"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All documents</option>
        {documents.map((item) => (
          <option key={item._id} value={item._id}>
            {item.title}
          </option>
        ))}
      </Select>
    </div>
  );
}
