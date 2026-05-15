import type { Metadata } from "next";
import { Layers3 } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { productCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Manage Categories",
  robots: { index: false, follow: false },
};

export default async function AdminCategoriesPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Categories</h1>
      <p className="mt-2 text-slate-600">
        Product categories used across filters, product forms, and homepage cards.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {productCategories.map((category) => (
          <article key={category.id} className="border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-orange-100 text-orange-600">
                <Layers3 size={22} />
              </div>
              <div>
                <h2 className="text-lg font-black">{category.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 border border-orange-200 bg-orange-50 p-5 text-sm leading-6 text-orange-900">
        Categories are stored centrally in <code>lib/data.ts</code> and used by
        the admin product form. Add a Supabase categories table later if you want
        non-developer category edits in production.
      </div>
    </AdminShell>
  );
}
