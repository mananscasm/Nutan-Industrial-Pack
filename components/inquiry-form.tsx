"use client";

import { useActionState, useEffect } from "react";
import { Send } from "lucide-react";
import toast from "react-hot-toast";
import { submitInquiry } from "@/lib/actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { ok: false, message: "" };

export function InquiryForm({ product }: { product?: string }) {
  const [state, action, pending] = useActionState(submitInquiry, initialState);

  useEffect(() => {
    if (!state.message) return;
    if (state.ok) toast.success(state.message);
    else toast.error(state.message);
  }, [state]);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="product" value={product ?? ""} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-700">Name</span>
          <input
            name="customer_name"
            required
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-700">Phone</span>
          <input
            name="phone"
            required
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
            placeholder="+91"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-bold text-slate-700">Company</span>
        <input
          name="company"
          className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          placeholder="Company name"
        />
      </label>
      <label className="block">
        <span className="text-sm font-bold text-slate-700">Requirement</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
          placeholder="Tell us machine type, output, product size, and timeline."
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 w-full items-center justify-center gap-2 bg-orange-500 px-5 text-sm font-black text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        <Send size={18} />
        {pending ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}
