import Card from "@/components/ui/Card";

export default function OverviewCard({ label, value, icon: Icon }) {
  const hasValue = value !== undefined;

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-slate-600">{label}</h3>
        <Icon className="text-blue-600" />
      </div>
      <p className="mt-3 text-3xl font-semibold text-[#0f2547]">
        {hasValue ? value : <span aria-hidden="true">–</span>}
      </p>
      {!hasValue && (
        <p className="mt-1 text-sm text-slate-500">Not available yet</p>
      )}
    </Card>
  );
}
