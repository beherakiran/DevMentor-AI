import EmptyState from "./EmptyState";
import PageHeading from "./PageHeading";

export default function FeaturePlaceholder({
  title,
  description,
  icon,
  accent,
  comingNext,
}) {
  return (
    <div className="space-y-6">
      <PageHeading title={title} description={description} />
      <EmptyState
        icon={icon}
        accent={accent}
        title="This feature will be implemented next"
        description={comingNext}
        className="min-h-96"
      />
    </div>
  );
}
