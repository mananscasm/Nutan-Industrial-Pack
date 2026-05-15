import type { Metadata } from "next";
import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { productCategories } from "@/lib/data";
import { getProducts } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse industrial packaging machines including strapping machines, band sealers, vacuum machines, shrink wrapping machines, and consumables.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = await getProducts({ category });

  return (
    <PageShell>
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-400">
            Product catalog
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight">
            Industrial packaging machines
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Compare categories, request machine guidance, and shortlist
            equipment for your line.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-4">
            <Link
              href="/products"
              className={`shrink-0 border px-4 py-2 text-sm font-bold ${
                !category
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-slate-200 text-slate-700"
              }`}
            >
              All
            </Link>
            {productCategories.map((item) => (
              <Link
                key={item.id}
                href={`/products?category=${encodeURIComponent(item.name)}`}
                className={`shrink-0 border px-4 py-2 text-sm font-bold ${
                  category === item.name
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {products.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex min-h-80 flex-col items-center justify-center border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <PackageOpen size={42} className="text-slate-400" />
              <h2 className="mt-4 text-xl font-black text-slate-950">
                No products found
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                This category has no visible products yet. Contact us for a
                matching machine recommendation.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Need help choosing?"
            title="Share your product size and target output."
            description="Our team will suggest machine options based on fitment, throughput, budget, and service requirements."
          />
        </div>
      </section>
    </PageShell>
  );
}
