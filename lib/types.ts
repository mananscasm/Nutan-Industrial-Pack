export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  category: string;
  featured: boolean;
  visible: boolean;
  created_at: string;
};

export type Inquiry = {
  id: string;
  customer_name: string;
  phone: string;
  company: string | null;
  message: string;
  product: string | null;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type ActionState = {
  ok: boolean;
  message: string;
};

export type SiteSettings = {
  company_name: string;
  logo_text: string;
  logo_url: string;
  tagline: string;
  owner_name: string;
  phone: string;
  whatsapp_phone: string;
  email: string;
  address: string;
  map_query: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_intro: string;
  hero_image: string;
  hero_badge_title: string;
  hero_badge_text: string;
  cta_title: string;
  cta_text: string;
  about_intro: string;
  about_image: string;
  category_images: Record<string, string>;
  gallery_images: string[];
  industries: string[];
  testimonials: Array<{
    name: string;
    quote: string;
  }>;
};
