import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { defaultSiteSettings, fallbackProducts } from "@/lib/data";
import type { Inquiry, Product, SiteSettings } from "@/lib/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const getSupabaseAdmin = cache(() => {
  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
});

export function getSupabaseBrowser() {
  if (!supabaseUrl || !anonKey) {
    return null;
  }

  return createClient(supabaseUrl, anonKey);
}

export async function getProducts(options?: {
  featured?: boolean;
  includeHidden?: boolean;
  category?: string;
}) {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return fallbackProducts.filter((product) => {
      if (options?.featured && !product.featured) return false;
      if (!options?.includeHidden && !product.visible) return false;
      if (options?.category && product.category !== options.category) return false;
      return true;
    });
  }

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (options?.featured) query = query.eq("featured", true);
  if (!options?.includeHidden) query = query.eq("visible", true);
  if (options?.category) query = query.eq("category", options.category);

  const { data, error } = await query;
  if (error) {
    console.error(error.message);
    return [];
  }

  return data as Product[];
}

export async function getProductBySlug(slug: string) {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return fallbackProducts.find((product) => product.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("visible", true)
    .single();

  if (error) return null;
  return data as Product;
}

export async function getProductById(id: string) {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return fallbackProducts.find((product) => product.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Product;
}

export async function getInquiries() {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return [] as Inquiry[];
  }

  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error.message);
    return [];
  }

  return data as Inquiry[];
}

export async function getSiteSettings() {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return defaultSiteSettings;
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("settings")
    .eq("id", "main")
    .maybeSingle();

  if (error || !data?.settings) {
    if (error) console.error(error.message);
    return defaultSiteSettings;
  }

  return {
    ...defaultSiteSettings,
    ...(data.settings as Partial<SiteSettings>),
  };
}
