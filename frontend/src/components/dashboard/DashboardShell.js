"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardSkeleton from "./DashboardSkeleton";
import Header from "./Header";
import MobileDrawer from "./MobileDrawer";
import Sidebar from "./Sidebar";

export default function DashboardShell({ children }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading) return <DashboardSkeleton />;

  if (!user) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-slate-50 font-sans">
        <span
          aria-hidden="true"
          className="size-8 animate-spin rounded-full border-3 border-slate-200 border-t-blue-600 motion-reduce:animate-none"
        />
        <p role="status" className="text-sm text-slate-600">
          Redirecting to login...
        </p>
      </main>
    );
  }

  return (
    <div className="flex flex-1 bg-slate-50 font-sans text-slate-900">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-slate-200 lg:block">
        <Sidebar />
      </aside>

      <MobileDrawer open={menuOpen} onClose={closeMenu} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
