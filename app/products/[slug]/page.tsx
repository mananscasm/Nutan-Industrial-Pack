import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageShell } from "@/components/page-shell";
import { formatPrice } from "@/lib/data";
import { getProductBySlug } from "@/lib/supabase";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <PageShell>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="overflow-hidden border border-slate-200 bg-slate-100">
              {product.images?.[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : null}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {(product.images ?? []).slice(0, 3).map((image) => (
                <img
                  key={image}
                  src={image}
                  alt={product.name}
                  className="aspect-[4/3] border border-slate-200 object-cover"
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-600">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              {product.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="border border-slate-200 px-5 py-4">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Price
                </div>
                <div className="mt-1 text-2xl font-black">
                  {formatPrice(product.price)}
                </div>
              </div>
              <div className="border border-slate-200 px-5 py-4">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Stock
                </div>
                <div className="mt-1 text-2xl font-black">{product.stock}</div>
              </div>
            </div>
            <div className="mt-8 grid gap-3">
              {[
                "Machine sizing guidance before purchase",
                "Consumables and spare planning support",
                "Installation and operational assistance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 font-bold">
                  <CheckCircle2 size={20} className="text-orange-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-100 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              Request quotation
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Include product dimensions, daily output, packaging material, and
              delivery city for a faster response.
            </p>
          </div>
          <div className="border border-slate-200 bg-white p-6">
            <InquiryForm product={product.name} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
