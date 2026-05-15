import Link from "next/link";
import { ArrowRight, PackageCheck } from "lucide-react";
import { formatPrice } from "@/lib/data";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];

  return (
    <article className="group overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              <PackageCheck size={42} />
            </div>
          )}
        </div>
        <div className="p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
            {product.category}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
            {product.name}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-lg font-black text-slate-950">
              {formatPrice(product.price)}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-orange-600">
              Details <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
