import type { Metadata } from "next";
import { Inbox } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { getInquiries } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Manage Inquiries",
  robots: { index: false, follow: false },
};

export default async function AdminInquiriesPage() {
  await requireAdmin();
  const inquiries = await getInquiries();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black tracking-tight">Inquiries</h1>
      <p className="mt-2 text-slate-600">
        Lead submissions from product pages, homepage CTAs, and contact forms.
      </p>
      <div className="mt-8 grid gap-4">
        {inquiries.map((inquiry) => (
          <article key={inquiry.id} className="border border-slate-200 bg-white p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h2 className="text-xl font-black">{inquiry.customer_name}</h2>
                <p className="mt-1 text-sm font-bold text-slate-600">
                  {inquiry.company ?? "No company"} | {inquiry.phone}
                </p>
              </div>
              <time className="text-sm font-bold text-slate-500">
                {new Date(inquiry.created_at).toLocaleString("en-IN")}
              </time>
            </div>
            {inquiry.product ? (
              <div className="mt-4 inline-flex bg-orange-100 px-3 py-1 text-xs font-black text-orange-700">
                {inquiry.product}
              </div>
            ) : null}
            <p className="mt-4 leading-7 text-slate-700">{inquiry.message}</p>
          </article>
        ))}
        {!inquiries.length ? (
          <div className="flex min-h-80 flex-col items-center justify-center border border-dashed border-slate-300 bg-white p-8 text-center">
            <Inbox size={44} className="text-slate-400" />
            <h2 className="mt-4 text-xl font-black">No inquiries yet</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
              Submitted inquiry forms will appear here once Supabase is configured.
            </p>
          </div>
        ) : null}
      </div>
    </AdminShell>
  );
}
