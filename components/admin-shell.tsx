import Link from "next/link";
import type { ReactNode } from "react";
import { Boxes, Gauge, Home, Inbox, Layers3, LogOut, Plus, Settings } from "lucide-react";
import { logoutAdmin } from "@/lib/actions";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/admin/homepage", label: "Homepage", icon: Home },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/add-product", label: "Add Product", icon: Plus },
  { href: "/admin/categories", label: "Categories", icon: Layers3 },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-slate-950 p-6 text-white lg:block">
        <div className="flex items-center gap-3 text-xl font-black">
          <Settings className="text-orange-400" />
          Admin Panel
        </div>
        <nav className="mt-10 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-3 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <Icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <form action={logoutAdmin} className="absolute bottom-6 left-6 right-6">
          <button className="flex w-full items-center gap-3 px-3 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white">
            <LogOut size={18} />
            Logout
          </button>
        </form>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="font-black">Nutan Admin</div>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 border border-slate-200 px-3 py-2 text-xs font-bold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
