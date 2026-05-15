"use client";

import { useActionState, useEffect } from "react";
import toast from "react-hot-toast";
import { loginAdmin } from "@/lib/actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { ok: false, message: "" };

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdmin, initialState);

  useEffect(() => {
    if (state.message && !state.ok) toast.error(state.message);
  }, [state]);

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="text-sm font-bold text-slate-700">Email</span>
        <input
          name="email"
          type="email"
          required
          className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          placeholder="admin@nutanindustrialpack.com"
        />
      </label>
      <label className="block">
        <span className="text-sm font-bold text-slate-700">Password</span>
        <input
          name="password"
          type="password"
          required
          className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          placeholder="Password"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="h-12 w-full bg-orange-500 text-sm font-black text-white transition hover:bg-orange-600 disabled:bg-slate-400"
      >
        {pending ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
