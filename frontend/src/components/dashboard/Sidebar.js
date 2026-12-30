"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import LogoutButton from "./LogoutButton";
import NavItem from "./NavItem";
import UserAvatar from "./UserAvatar";
import { navItems } from "./navItems";

export default function Sidebar({ onNavigate }) {
  const { user } = useAuth();

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 shrink-0 items-center px-6">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="rounded text-lg font-semibold tracking-tight text-[#0f2547] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          DevMentor <span className="text-blue-600">AI</span>
        </Link>
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavItem item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-slate-200 p-3">
        <div className="flex items-center gap-3 px-3 py-2">
          <UserAvatar name={user.name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {user.name}
            </p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
        <LogoutButton onError={onNavigate} />
      </div>
    </div>
  );
}
