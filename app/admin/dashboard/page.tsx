import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { getInquiries, getProducts } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [products, inquiries] = await Promise.all([
    getProducts({ includeHidden: true }),
    getInquiries(),
  ]);

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          ["Products", products.length],
          ["Visible", products.filter((product) => product.visible).length],
          ["Inquiries", inquiries.length],
        ].map(([label, value]) => (
          <div key={String(label)} className="border border-slate-200 bg-white p-6">
            <div className="text-sm font-bold uppercase tracking-wide text-slate-500">
              {label}
            </div>
            <div className="mt-2 text-4xl font-black text-slate-950">
              {value}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-black">Recent inquiries</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {inquiries.slice(0, 5).map((inquiry) => (
            <div key={inquiry.id} className="py-4">
              <div className="font-bold">{inquiry.customer_name}</div>
              <div className="mt-1 text-sm text-slate-600">{inquiry.message}</div>
            </div>
          ))}
          {!inquiries.length ? (
            <div className="py-8 text-center text-sm font-bold text-slate-500">
              No inquiries yet.
            </div>
          ) : null}
        </div>
      </div>
    </AdminShell>
  );
}
