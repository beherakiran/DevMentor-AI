import Card from "@/components/ui/Card";

export default function EmptyState({
  title,
  description,
  icon: Icon,
  className = "",
  children,
}) {
  return (
    <Card
      className={`flex flex-col items-center justify-center px-6 py-10 text-center ${className}`}
    >
      <span className="rounded-full bg-slate-100 p-3 text-slate-500">
        <Icon className="size-6" />
      </span>
      <p className="mt-4 font-medium text-slate-900">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-pretty text-slate-600">
        {description}
      </p>
      {children}
    </Card>
  );
}
