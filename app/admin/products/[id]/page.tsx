import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminProductForm } from "@/components/admin-product-form";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { getProductById } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Edit Product",
  robots: { index: false, follow: false },
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Edit product</h1>
      <p className="mt-2 text-slate-600">
        Update product details, price, stock, images, and catalog visibility.
      </p>
      <div className="mt-8">
        <AdminProductForm product={product} />
      </div>
    </AdminShell>
  );
}
