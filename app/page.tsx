import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { InquiryForm } from "@/components/inquiry-form";
import { productCategories } from "@/lib/data";
import { getProducts, getSiteSettings } from "@/lib/supabase";

export default async function Home() {
  const [featuredProducts, settings] = await Promise.all([
    getProducts({ featured: true }),
    getSiteSettings(),
  ]);

  return (
    <PageShell settings={settings}>
      <section className="industrial-grid overflow-hidden bg-white">
        <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <FadeIn>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-orange-600">
              {settings.hero_eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              {settings.hero_title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              {settings.hero_intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex h-13 items-center justify-center gap-2 bg-orange-500 px-6 text-sm font-black text-white transition hover:bg-orange-600"
              >
                Explore Products <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-13 items-center justify-center border border-slate-300 bg-white px-6 text-sm font-black text-slate-950 transition hover:border-orange-500 hover:text-orange-600"
              >
                Request a Quote
              </Link>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {[
                ["500+", "Machines supplied"],
                ["24 hr", "Quote response"],
                ["5", "Core categories"],
              ].map(([value, label]) => (
                <div key={label} className="border-l-4 border-orange-500 bg-white p-4 shadow-sm">
                  <div className="text-2xl font-black text-slate-950">{value}</div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="relative">
              <img
                src={settings.hero_image}
                alt={settings.hero_title}
                className="machine-shadow aspect-[4/3] w-full object-cover"
              />
              <div className="absolute -bottom-8 left-6 right-6 bg-slate-950 p-5 text-white shadow-xl">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
                  {settings.hero_badge_title}
                </p>
                <p className="mt-2 text-lg font-bold">
                  {settings.hero_badge_text}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Categories"
            title="Packaging systems for production floors"
            description="Choose by machine type, throughput needs, product dimensions, and dispatch workflow."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {productCategories.map((category) => (
              <FadeIn key={category.id}>
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group block h-full overflow-hidden border border-slate-200 bg-white"
                >
                  <img
                    src={settings.category_images[category.name] ?? category.image}
                    alt={category.name}
                    className="aspect-[5/4] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-black text-slate-950">{category.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why choose us"
            title="Built for purchase teams and plant teams"
            description="Clear options, dependable sourcing, practical installation support, and machines selected around your production constraints."
            light
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              [Factory, "Industrial fitment", "Machine recommendations based on product size, output targets, and line layout."],
              [ShieldCheck, "Trusted supply", "Transparent pricing, category knowledge, and durable machines from proven vendors."],
              [Truck, "Support after dispatch", "Assistance for setup, consumables, spares, and planned machine upgrades."],
            ].map(([Icon, title, text]) => (
              <FadeIn key={String(title)}>
                <div className="h-full border border-white/10 bg-white/5 p-7">
                  <Icon className="text-orange-400" size={34} />
                  <h3 className="mt-5 text-xl font-black">{title as string}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{text as string}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Featured" title="Popular machines" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 3).map((product) => (
              <FadeIn key={product.id}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Industries"
              title="Serving production-heavy businesses"
              description={`${settings.company_name} supports teams that need consistent packaging quality across repeat SKUs and seasonal volume spikes.`}
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {settings.industries.map((industry) => (
                <div key={industry} className="flex items-center gap-3 bg-white p-4 font-bold text-slate-800">
                  <CheckCircle2 size={20} className="text-orange-500" />
                  {industry}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {settings.testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="border-l-4 border-orange-500 bg-white p-6 shadow-sm">
                <p className="text-base leading-7 text-slate-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-black text-slate-950">
                  {testimonial.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Gallery"
            title="Machine visuals and industrial references"
            description="These homepage visuals can be updated from the admin panel as your product line and project portfolio changes."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {settings.gallery_images.slice(0, 6).map((image, index) => (
              <img
                key={`${image}-${index}`}
                src={image}
                alt={`${settings.company_name} gallery ${index + 1}`}
                className="aspect-[4/3] w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="bg-slate-950 p-8 text-white lg:p-10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-400">
              Fast quotation
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight">
              {settings.cta_title}
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              {settings.cta_text}
            </p>
          </div>
          <div className="border border-slate-200 p-6 shadow-sm">
            <InquiryForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
