import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex min-h-[70vh] items-center justify-center px-4 text-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">
            Not found
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight">
            This page is not available.
          </h1>
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center bg-orange-500 px-6 text-sm font-black text-white"
          >
            Back to homepage
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
