import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageShell } from "@/components/page-shell";
import { getSiteSettings } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Nutan Industrial Pack for industrial packaging machine quotes and service support.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const mapQuery = encodeURIComponent(settings.map_query || settings.address);

  return (
    <PageShell settings={settings}>
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-400">
            Contact sales
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight">
            Get a packaging machine quote
          </h1>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="space-y-5">
            {[
              [MapPin, `Owner: ${settings.owner_name}`],
              [Phone, settings.phone],
              [Mail, settings.email],
              [MapPin, settings.address],
            ].map(([Icon, text]) => (
              <div key={String(text)} className="flex gap-4 border border-slate-200 p-5">
                <Icon className="text-orange-500" size={24} />
                <div className="font-bold text-slate-900">{text as string}</div>
              </div>
            ))}
            <iframe
              title="Nutan Industrial Pack map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-80 w-full border-0"
              loading="lazy"
            />
          </div>
          <div className="border border-slate-200 p-6 shadow-sm">
            <InquiryForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
