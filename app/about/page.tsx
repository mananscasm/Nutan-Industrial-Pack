import type { Metadata } from "next";
import { Award, Factory, Gauge, Wrench } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionHeader } from "@/components/section-header";
import { getSiteSettings } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Nutan Industrial Pack, an industrial packaging machine and consumables supplier.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <PageShell settings={settings}>
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-400">
              About Nutan
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight">
              Practical packaging expertise for Indian industry.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              {settings.about_intro}
            </p>
          </div>
          <img
            src={settings.about_image}
            alt="Industrial machine floor"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Operating approach"
            title="Recommendations built around throughput, fitment, and serviceability"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              [Factory, "Line fitment"],
              [Gauge, "Output planning"],
              [Wrench, "Service support"],
              [Award, "Reliable sourcing"],
            ].map(([Icon, label]) => (
              <div key={String(label)} className="border border-slate-200 p-6">
                <Icon className="text-orange-500" size={32} />
                <h2 className="mt-5 text-xl font-black">{label as string}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
