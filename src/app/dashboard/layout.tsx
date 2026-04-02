"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import {
  LayoutDashboard,
  Package,
  FileText,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { AutoLogout } from "@/components/admin/AutoLogout";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Produk", href: "/dashboard/produk", icon: Package },
  { label: "Artikel", href: "/dashboard/artikel", icon: FileText },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/akses-karyawan");
    router.refresh();
  }

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex bg-[#f8f9fb]">
      <AutoLogout />

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[240px] bg-white flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="px-5 pt-6 pb-5 flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-bold text-zinc-900 leading-tight">
              Penjelajah Lele
            </p>
            <p className="text-[11px] text-zinc-400 leading-tight">Nusantara</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden text-zinc-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4">
          <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Menu
          </p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
                    active
                      ? "bg-emerald-50 text-emerald-600 font-semibold"
                      : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] ${
                      active ? "text-emerald-500" : "text-zinc-400"
                    }`}
                    strokeWidth={active ? 2.2 : 1.7}
                  />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom */}
        <div className="px-4 pb-4 mt-auto space-y-3">
          {/* Security Badge */}
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[12px] font-semibold text-zinc-700">
                Security Active
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 pl-4">
              Auto-logout dalam 5 menit
            </p>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg border border-zinc-200 text-[13px] font-medium text-zinc-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Mobile-only top bar */}
        <header className="h-14 flex items-center px-5 lg:hidden bg-white border-b border-zinc-100 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1 text-zinc-600"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="ml-3 text-sm font-semibold text-zinc-800">
            Dashboard
          </span>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 lg:px-10 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
