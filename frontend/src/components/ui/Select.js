export default function Select({ className = "", ...props }) {
  return (
    <select
      className={`h-11 w-full truncate rounded-lg border border-slate-300 bg-white px-3 text-base text-ink outline-none focus:border-primary focus:ring-3 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-canvas ${className}`}
      {...props}
    />
  );
}
