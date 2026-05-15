"use client";

import { useActionState, useEffect } from "react";
import toast from "react-hot-toast";
import { saveSiteSettings } from "@/lib/actions";
import type { ActionState, SiteSettings } from "@/lib/types";

const initialState: ActionState = { ok: false, message: "" };

function Field({
  label,
  name,
  defaultValue,
  type = "text",
}: {
  label: string;
  name: keyof SiteSettings | string;
  defaultValue?: string;
  type?: string;
}) {
  return (
    <label>
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
  rows = 4,
  help,
}: {
  label: string;
  name: keyof SiteSettings | string;
  defaultValue?: string;
  rows?: number;
  help?: string;
}) {
  return (
    <label>
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={rows}
        className="mt-2 w-full border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
      />
      {help ? <span className="mt-1 block text-xs text-slate-500">{help}</span> : null}
    </label>
  );
}

function FileField({ label, name, multiple = false }: { label: string; name: string; multiple?: boolean }) {
  return (
    <label>
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <input
        name={name}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="mt-2 w-full border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm"
      />
    </label>
  );
}

export function AdminSiteSettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSiteSettings, initialState);

  useEffect(() => {
    if (!state.message) return;
    if (state.ok) toast.success(state.message);
    else toast.error(state.message);
  }, [state]);

  return (
    <form action={action} className="space-y-8">
      <section className="border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-black">Company details</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Company name" name="company_name" defaultValue={settings.company_name} />
          <Field label="Short logo text" name="logo_text" defaultValue={settings.logo_text} />
          <Field label="Logo image URL" name="logo_url" defaultValue={settings.logo_url} />
          <FileField label="Upload logo" name="logo_file" />
          <Field label="Tagline" name="tagline" defaultValue={settings.tagline} />
          <Field label="Owner name" name="owner_name" defaultValue={settings.owner_name} />
          <Field label="Phone" name="phone" defaultValue={settings.phone} />
          <Field label="WhatsApp number, country code only" name="whatsapp_phone" defaultValue={settings.whatsapp_phone} />
          <Field label="Email" name="email" defaultValue={settings.email} type="email" />
          <Field label="Address" name="address" defaultValue={settings.address} />
          <Field label="Google Maps query" name="map_query" defaultValue={settings.map_query} />
        </div>
      </section>

      <section className="border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-black">Homepage hero</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Hero eyebrow" name="hero_eyebrow" defaultValue={settings.hero_eyebrow} />
          <Field label="Hero title" name="hero_title" defaultValue={settings.hero_title} />
          <Field label="Hero image URL" name="hero_image" defaultValue={settings.hero_image} />
          <FileField label="Upload hero image" name="hero_file" />
          <Field label="Hero badge title" name="hero_badge_title" defaultValue={settings.hero_badge_title} />
          <Field label="Hero badge text" name="hero_badge_text" defaultValue={settings.hero_badge_text} />
        </div>
        <div className="mt-5">
          <TextArea label="Hero introduction" name="hero_intro" defaultValue={settings.hero_intro} rows={5} />
        </div>
      </section>

      <section className="border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-black">About, CTA, gallery</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="About image URL" name="about_image" defaultValue={settings.about_image} />
          <FileField label="Upload about image" name="about_file" />
        </div>
        <div className="mt-5 grid gap-5">
          <TextArea label="About introduction" name="about_intro" defaultValue={settings.about_intro} rows={5} />
          <TextArea
            label="Homepage category card photos"
            name="category_images"
            defaultValue={Object.entries(settings.category_images)
              .map(([category, image]) => `${category}|${image}`)
              .join("\n")}
            rows={6}
            help="One per line using: Category name|Image URL"
          />
          <Field label="Inquiry CTA title" name="cta_title" defaultValue={settings.cta_title} />
          <TextArea label="Inquiry CTA text" name="cta_text" defaultValue={settings.cta_text} />
          <TextArea
            label="Gallery image URLs"
            name="gallery_images"
            defaultValue={settings.gallery_images.join("\n")}
            rows={6}
            help="One image URL per line. Uploaded gallery files are appended."
          />
          <FileField label="Upload gallery photos" name="gallery_files" multiple />
        </div>
      </section>

      <section className="border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-black">Homepage lists</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <TextArea
            label="Industries served"
            name="industries"
            defaultValue={settings.industries.join("\n")}
            rows={8}
            help="One industry per line."
          />
          <TextArea
            label="Testimonials"
            name="testimonials"
            defaultValue={settings.testimonials
              .map((testimonial) => `${testimonial.name}|${testimonial.quote}`)
              .join("\n")}
            rows={8}
            help="One per line using: Customer name|Quote text"
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-orange-500 px-6 text-sm font-black text-white transition hover:bg-orange-600 disabled:bg-slate-400"
      >
        {pending ? "Saving..." : "Save Frontend Details"}
      </button>
    </form>
  );
}
