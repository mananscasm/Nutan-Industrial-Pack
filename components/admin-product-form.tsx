"use client";

import { useActionState, useEffect } from "react";
import toast from "react-hot-toast";
import { productCategories } from "@/lib/data";
import { saveProduct } from "@/lib/actions";
import type { ActionState, Product } from "@/lib/types";

const initialState: ActionState = { ok: false, message: "" };

export function AdminProductForm({ product }: { product?: Product }) {
  const [state, action, pending] = useActionState(saveProduct, initialState);

  useEffect(() => {
    if (!state.message) return;
    if (state.ok) toast.success(state.message);
    else toast.error(state.message);
  }, [state]);

  return (
    <form
      action={action}
      className="grid gap-5 border border-slate-200 bg-white p-5 shadow-sm"
    >
      <input type="hidden" name="id" value={product?.id ?? ""} />
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="text-sm font-bold text-slate-700">Product name</span>
          <input
            name="name"
            defaultValue={product?.name}
            required
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          />
        </label>
        <label>
          <span className="text-sm font-bold text-slate-700">Slug</span>
          <input
            name="slug"
            defaultValue={product?.slug}
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          />
        </label>
      </div>
      <label>
        <span className="text-sm font-bold text-slate-700">Description</span>
        <textarea
          name="description"
          defaultValue={product?.description}
          required
          rows={5}
          className="mt-2 w-full border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
        />
      </label>
      <div className="grid gap-5 md:grid-cols-3">
        <label>
          <span className="text-sm font-bold text-slate-700">Price</span>
          <input
            name="price"
            type="number"
            defaultValue={product?.price ?? 0}
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          />
        </label>
        <label>
          <span className="text-sm font-bold text-slate-700">Stock</span>
          <input
            name="stock"
            type="number"
            defaultValue={product?.stock ?? 0}
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          />
        </label>
        <label>
          <span className="text-sm font-bold text-slate-700">Category</span>
          <select
            name="category"
            defaultValue={product?.category ?? productCategories[0].name}
            className="mt-2 h-12 w-full border border-slate-300 px-4 outline-none focus:border-orange-500"
          >
            {productCategories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span className="text-sm font-bold text-slate-700">
          Product image URLs, one per line
        </span>
        <textarea
          name="images"
          defaultValue={product?.images?.join("\n")}
          rows={3}
          className="mt-2 w-full border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
        />
      </label>
      <label>
        <span className="text-sm font-bold text-slate-700">
          Upload product image
        </span>
        <input
          name="image_file"
          type="file"
          accept="image/*"
          className="mt-2 w-full border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm"
        />
      </label>
      <div className="flex flex-wrap gap-5">
        <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-700">
          <input name="featured" type="checkbox" defaultChecked={product?.featured} />
          Featured
        </label>
        <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-700">
          <input
            name="visible"
            type="checkbox"
            defaultChecked={product?.visible ?? true}
          />
          Visible
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-orange-500 px-6 text-sm font-black text-white transition hover:bg-orange-600 disabled:bg-slate-400"
      >
        {pending ? "Saving..." : product ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
