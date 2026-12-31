const base =
  "inline-flex cursor-pointer items-center rounded-lg font-medium focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-primary text-white shadow-sm hover:bg-primary-dark focus-visible:outline-offset-2",
  secondary:
    "border border-slate-300 bg-white text-slate-700 hover:bg-canvas focus-visible:outline-offset-2",
  danger:
    "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:outline-offset-2",
  ghost: "text-muted hover:bg-canvas hover:text-ink",
};

const sizes = {
  md: "justify-center px-4 py-2.5 text-sm",
  lg: "justify-center px-4 py-3",
  icon: "justify-center p-2.5",
  row: "w-full justify-start gap-3 px-3 py-2.5 text-sm",
};

export function buttonStyles({ variant = "primary", size = "md" } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export default function Button({
  variant,
  size,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`${buttonStyles({ variant, size })} ${className}`}
      {...props}
    />
  );
}
