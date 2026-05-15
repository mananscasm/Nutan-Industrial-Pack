"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, requireAdmin, setAdminSession } from "@/lib/auth";
import { defaultSiteSettings, productCategories } from "@/lib/data";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { ActionState } from "@/lib/types";

const ok = (message: string): ActionState => ({ ok: true, message });
const fail = (message: string): ActionState => ({ ok: false, message });

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function submitInquiry(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const payload = {
    customer_name: text(formData, "customer_name"),
    phone: text(formData, "phone"),
    company: text(formData, "company") || null,
    message: text(formData, "message"),
    product: text(formData, "product") || null,
  };

  if (!payload.customer_name || !payload.phone || !payload.message) {
    return fail("Please add your name, phone number, and requirement.");
  }

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("inquiries").insert(payload);
    if (error) return fail(error.message);
  }

  revalidatePath("/admin/inquiries");
  return ok("Inquiry submitted. Our team will contact you shortly.");
}

export async function loginAdmin(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = text(formData, "email");
  const password = text(formData, "password");
  const expectedEmail = process.env.ADMIN_EMAIL ?? "admin@nutanindustrialpack.com";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "admin12345";

  if (email !== expectedEmail || password !== expectedPassword) {
    return fail("Invalid admin credentials.");
  }

  await setAdminSession();
  redirect("/admin/dashboard");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

async function uploadProductImage(file: File) {
  const supabase = getSupabaseAdmin();

  if (!supabase || file.size === 0) {
    return null;
  }

  const extension = file.name.split(".").pop() ?? "jpg";
  const path = `products/${Date.now()}-${slugify(file.name)}.${extension}`;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { upsert: false });

  if (error) return null;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

async function uploadPublicAsset(file: File, folder = "site") {
  const supabase = getSupabaseAdmin();

  if (!supabase || file.size === 0) {
    return null;
  }

  const extension = file.name.split(".").pop() ?? "jpg";
  const path = `${folder}/${Date.now()}-${slugify(file.name)}.${extension}`;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { upsert: false });

  if (error) return null;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

function listFromTextarea(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function testimonialsFromTextarea(value: string) {
  return listFromTextarea(value).map((line) => {
    const [name, ...quoteParts] = line.split("|");
    return {
      name: name?.trim() || "Customer",
      quote: quoteParts.join("|").trim() || "Professional support and reliable supply.",
    };
  });
}

function categoryImagesFromTextarea(value: string) {
  return Object.fromEntries(
    listFromTextarea(value)
      .map((line) => {
        const [category, ...urlParts] = line.split("|");
        return [category?.trim(), urlParts.join("|").trim()];
      })
      .filter(([category, url]) => category && url),
  );
}

export async function saveSiteSettings(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const logoFile = formData.get("logo_file");
  const heroFile = formData.get("hero_file");
  const aboutFile = formData.get("about_file");
  const galleryFiles = formData.getAll("gallery_files");

  const uploadedLogo =
    logoFile instanceof File ? await uploadPublicAsset(logoFile, "site") : null;
  const uploadedHero =
    heroFile instanceof File ? await uploadPublicAsset(heroFile, "site") : null;
  const uploadedAbout =
    aboutFile instanceof File ? await uploadPublicAsset(aboutFile, "site") : null;

  const uploadedGallery = (
    await Promise.all(
      galleryFiles.map((file) =>
        file instanceof File ? uploadPublicAsset(file, "site/gallery") : null,
      ),
    )
  ).filter(Boolean) as string[];

  const galleryUrls = [
    ...listFromTextarea(text(formData, "gallery_images")),
    ...uploadedGallery,
  ];

  const settings = {
    ...defaultSiteSettings,
    company_name: text(formData, "company_name") || defaultSiteSettings.company_name,
    logo_text: text(formData, "logo_text") || defaultSiteSettings.logo_text,
    logo_url: uploadedLogo || text(formData, "logo_url"),
    tagline: text(formData, "tagline"),
    owner_name: text(formData, "owner_name"),
    phone: text(formData, "phone"),
    whatsapp_phone: text(formData, "whatsapp_phone"),
    email: text(formData, "email"),
    address: text(formData, "address"),
    map_query: text(formData, "map_query"),
    hero_eyebrow: text(formData, "hero_eyebrow"),
    hero_title: text(formData, "hero_title"),
    hero_intro: text(formData, "hero_intro"),
    hero_image: uploadedHero || text(formData, "hero_image"),
    hero_badge_title: text(formData, "hero_badge_title"),
    hero_badge_text: text(formData, "hero_badge_text"),
    cta_title: text(formData, "cta_title"),
    cta_text: text(formData, "cta_text"),
    about_intro: text(formData, "about_intro"),
    about_image: uploadedAbout || text(formData, "about_image"),
    category_images: {
      ...defaultSiteSettings.category_images,
      ...categoryImagesFromTextarea(text(formData, "category_images")),
    },
    gallery_images: galleryUrls.length ? galleryUrls : defaultSiteSettings.gallery_images,
    industries: listFromTextarea(text(formData, "industries")),
    testimonials: testimonialsFromTextarea(text(formData, "testimonials")),
  };

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return ok("Preview only. Add Supabase env vars to persist homepage details.");
  }

  const { error } = await supabase.from("site_settings").upsert({
    id: "main",
    settings,
    updated_at: new Date().toISOString(),
  });

  if (error) return fail(error.message);

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/homepage");
  return ok("Homepage and company details updated.");
}

export async function saveProduct(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = text(formData, "id");
  const name = text(formData, "name");
  const category = text(formData, "category");
  const rawImages = text(formData, "images");
  const uploadedImage = formData.get("image_file");
  const imageUrl =
    uploadedImage instanceof File ? await uploadProductImage(uploadedImage) : null;
  const images = [
    ...rawImages
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
    ...(imageUrl ? [imageUrl] : []),
  ];

  if (!name || !text(formData, "description")) {
    return fail("Product name and description are required.");
  }

  if (!productCategories.some((item) => item.name === category)) {
    return fail("Please choose a valid category.");
  }

  const payload = {
    name,
    slug: text(formData, "slug") || slugify(name),
    description: text(formData, "description"),
    price: Number(text(formData, "price") || 0),
    stock: Number(text(formData, "stock") || 0),
    images,
    category,
    featured: formData.get("featured") === "on",
    visible: formData.get("visible") === "on",
  };

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return ok("Saved locally for preview. Add Supabase env vars to persist products.");
  }

  const { error } = id
    ? await supabase.from("products").update(payload).eq("id", id)
    : await supabase.from("products").insert(payload);

  if (error) return fail(error.message);

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  return ok(id ? "Product updated." : "Product added.");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id");
  const supabase = getSupabaseAdmin();

  if (supabase && id) {
    await supabase.from("products").delete().eq("id", id);
  }

  revalidatePath("/admin/products");
}

export async function toggleProductVisibility(formData: FormData) {
  await requireAdmin();
  const id = text(formData, "id");
  const visible = text(formData, "visible") === "true";
  const supabase = getSupabaseAdmin();

  if (supabase && id) {
    await supabase.from("products").update({ visible: !visible }).eq("id", id);
  }

  revalidatePath("/admin/products");
}
