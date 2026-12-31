"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActivePath } from "./navItems";

export default function NavItem({ item, onNavigate }) {
  const pathname = usePathname();
  const active = isActivePath(pathname, item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary ${
        active
          ? "bg-blue-50 text-blue-700"
          : "text-muted hover:bg-canvas hover:text-ink"
      }`}
    >
      <Icon />
      {item.label}
    </Link>
  );
}
