const base =
  "inline-flex cursor-pointer items-center rounded-lg font-medium focus-visible:outline-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-[#0f2547] text-white shadow-sm hover:bg-[#1b3a6b] focus-visible:outline-offset-2",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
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
