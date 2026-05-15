import type { Metadata } from "next";
import Link from "next/link";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { deleteProduct, toggleProductVisibility } from "@/lib/actions";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/data";
import { getProducts } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Manage Products",
  robots: { index: false, follow: false },
};

export default async function AdminProductsPage() {
  await requireAdmin();
  const products = await getProducts({ includeHidden: true });

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Products</h1>
          <p className="mt-2 text-slate-600">Edit prices, stock, images, and visibility.</p>
        </div>
        <Link
          href="/admin/add-product"
          className="inline-flex h-11 items-center justify-center gap-2 bg-orange-500 px-4 text-sm font-black text-white"
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>
      <div className="mt-8 overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[860px] text-left">
          <thead className="bg-slate-50 text-xs font-black uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-4">Product</th>
              <th className="px-4 py-4">Category</th>
              <th className="px-4 py-4">Price</th>
              <th className="px-4 py-4">Stock</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-4">
                  <div className="font-black text-slate-950">{product.name}</div>
                  <div className="text-xs text-slate-500">{product.slug}</div>
                </td>
                <td className="px-4 py-4 text-sm">{product.category}</td>
                <td className="px-4 py-4 text-sm font-bold">
                  {formatPrice(product.price)}
                </td>
                <td className="px-4 py-4 text-sm font-bold">{product.stock}</td>
                <td className="px-4 py-4">
                  <span className={`px-3 py-1 text-xs font-black ${product.visible ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-600"}`}>
                    {product.visible ? "Visible" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/products/${product.id}`}
                      aria-label={`Edit ${product.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center border border-slate-200"
                    >
                      <Pencil size={17} />
                    </Link>
                    <form action={toggleProductVisibility}>
                      <input type="hidden" name="id" value={product.id} />
                      <input
                        type="hidden"
                        name="visible"
                        value={String(product.visible)}
                      />
                      <button
                        aria-label="Toggle visibility"
                        className="inline-flex h-10 w-10 items-center justify-center border border-slate-200"
                      >
                        {product.visible ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </form>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={product.id} />
                      <button
                        aria-label="Delete product"
                        className="inline-flex h-10 w-10 items-center justify-center border border-red-200 text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!products.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm font-bold text-slate-500">
                  No products yet. Add your first product to publish the catalog.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
