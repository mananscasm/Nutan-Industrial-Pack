import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-shell";
import { AdminSiteSettingsForm } from "@/components/admin-site-settings-form";
import { requireAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Edit Homepage",
  robots: { index: false, follow: false },
};

export default async function AdminHomepagePage() {
  await requireAdmin();
  const settings = await getSiteSettings();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Homepage details</h1>
      <p className="mt-2 text-slate-600">
        Change company logo, contact details, homepage introduction, CTA copy,
        industry list, testimonials, and frontend photos.
      </p>
      <div className="mt-8">
        <AdminSiteSettingsForm settings={settings} />
      </div>
    </AdminShell>
  );
}
