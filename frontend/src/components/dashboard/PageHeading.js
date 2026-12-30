export default function PageHeading({ title, description }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-balance wrap-anywhere text-[#0f2547] sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1.5 text-slate-600">{description}</p>
    </div>
  );
}
