import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md border border-white/10 bg-white p-7 shadow-2xl">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">
          Nutan Admin
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Secure login
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Sign in to manage products, pricing, stock, categories, and inquiries.
        </p>
        <AdminLoginForm />
      </div>
    </main>
  );
}
