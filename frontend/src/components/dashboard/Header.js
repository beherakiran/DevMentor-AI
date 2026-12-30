"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Menu } from "@/components/icons";
import Button from "@/components/ui/Button";
import UserAvatar from "./UserAvatar";
import { isActivePath, navItems } from "./navItems";

export default function Header({ menuOpen, onOpenMenu }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const currentItem = navItems.find((item) => isActivePath(pathname, item.href));

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="-ml-2 lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMenu}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
        >
          <Menu />
        </Button>
      </div>

      <p className="font-medium text-slate-900">{currentItem?.label}</p>

      <div className="ml-auto flex min-w-0 items-center gap-3">
        <span className="hidden max-w-48 truncate text-sm text-slate-600 sm:block">
          {user.name}
        </span>
        <UserAvatar name={user.name} />
      </div>
    </header>
  );
}
