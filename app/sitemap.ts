import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://nutanindustrialpack.com";
  const products = await getProducts();

  return [
    "",
    "/about",
    "/products",
    "/contact",
    ...products.map((product) => `/products/${product.slug}`),
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/products") ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
