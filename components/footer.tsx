import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="text-2xl font-black">{settings.company_name}</div>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
            Industrial packaging machines, consumables, installation support,
            and responsive after-sales service for production teams.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
            Company
          </h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link href="/about">About</Link>
            <Link href="/products">Products</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/admin/login">Admin</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p className="flex gap-2">
              <MapPin size={18} className="shrink-0 text-orange-400" />
              {settings.address}
            </p>
            <p className="font-bold text-slate-200">
              Owner: {settings.owner_name}
            </p>
            <p className="flex gap-2">
              <Phone size={18} className="shrink-0 text-orange-400" />
              {settings.phone}
            </p>
            <p className="flex gap-2">
              <Mail size={18} className="shrink-0 text-orange-400" />
              {settings.email}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        Copyright 2026 {settings.company_name}. All rights reserved.
      </div>
    </footer>
  );
}
