"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import type { SiteSettings } from "@/lib/types";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          {settings.logo_url ? (
            <img
              src={settings.logo_url}
              alt={`${settings.company_name} logo`}
              className="h-11 w-11 object-contain"
            />
          ) : (
            <span className="flex h-11 w-11 items-center justify-center bg-slate-950 text-base font-black text-orange-500">
              {settings.logo_text}
            </span>
          )}
          <span>
            <span className="block text-lg font-extrabold tracking-tight text-slate-950">
              {settings.company_name}
            </span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {settings.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-orange-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={telHref}
            className="inline-flex h-11 items-center gap-2 border border-slate-300 px-4 text-sm font-bold text-slate-900 transition hover:border-orange-500 hover:text-orange-600"
          >
            <Phone size={17} />
            Call Sales
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center bg-orange-500 px-5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Get Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center border border-slate-300 text-slate-950 lg:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-base font-semibold text-slate-800"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-orange-500 px-4 py-3 text-center font-bold text-white"
            >
              Request Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
