export default function Card({ as: Component = "div", className = "", ...props }) {
  return (
    <Component
      className={`rounded-xl border border-slate-200 bg-white shadow-xs ${className}`}
      {...props}
    />
  );
}
