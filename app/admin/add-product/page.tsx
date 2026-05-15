import type { Metadata } from "next";
import { AdminProductForm } from "@/components/admin-product-form";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Add Product",
  robots: { index: false, follow: false },
};

export default async function AddProductPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Add product</h1>
      <p className="mt-2 text-slate-600">
        Create a product, set category, price, stock, visibility, and images.
      </p>
      <div className="mt-8">
        <AdminProductForm />
      </div>
    </AdminShell>
  );
}
