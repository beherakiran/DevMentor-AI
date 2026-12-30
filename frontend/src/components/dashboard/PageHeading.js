export default function PageHeading({ title, description }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-balance wrap-anywhere text-ink sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1.5 text-muted">{description}</p>
    </div>
  );
}
