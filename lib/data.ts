import type { Category, Product, SiteSettings } from "@/lib/types";

export const productCategories: Category[] = [
  {
    id: "box-strapping-machines",
    name: "Box Strapping Machines",
    description: "Semi and fully automatic strapping systems for cartons, bundles, and dispatch lines.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "band-sealers",
    name: "Band Sealers",
    description: "Continuous sealing machines for pouches, packets, food, pharma, and industrial SKUs.",
    image:
      "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "vacuum-packaging-machines",
    name: "Vacuum Packaging Machines",
    description: "Table-top and chamber vacuum solutions for product protection and shelf-life control.",
    image:
      "https://images.unsplash.com/photo-1581092916357-5896ebc48073?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "shrink-wrapping-machines",
    name: "Shrink Wrapping Machines",
    description: "Shrink tunnels and sealing systems for retail-ready, tamper-resistant secondary packaging.",
    image:
      "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "packaging-consumables",
    name: "Packaging Consumables",
    description: "Straps, films, sealing rolls, tapes, and line consumables selected for machine compatibility.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const machineImages = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1581092916357-5896ebc48073?auto=format&fit=crop&w=1400&q=85",
];

export const fallbackProducts: Product[] = [
  {
    id: "p-001",
    name: "Automatic Box Strapping Machine",
    slug: "automatic-box-strapping-machine",
    description:
      "High-speed carton strapping machine for dispatch teams that need consistent tension, clean seals, and dependable uptime.",
    price: 185000,
    stock: 8,
    images: [machineImages[0]],
    category: "Box Strapping Machines",
    featured: true,
    visible: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "p-002",
    name: "Continuous Band Sealer",
    slug: "continuous-band-sealer",
    description:
      "Industrial pouch sealer with adjustable conveyor speed, temperature control, and production-friendly operation.",
    price: 42000,
    stock: 16,
    images: [machineImages[1]],
    category: "Band Sealers",
    featured: true,
    visible: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "p-003",
    name: "Double Chamber Vacuum Machine",
    slug: "double-chamber-vacuum-machine",
    description:
      "Heavy-duty vacuum packaging system for food processing, engineering components, and export packaging.",
    price: 245000,
    stock: 4,
    images: [machineImages[2]],
    category: "Vacuum Packaging Machines",
    featured: true,
    visible: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "p-004",
    name: "Shrink Tunnel With L Sealer",
    slug: "shrink-tunnel-with-l-sealer",
    description:
      "Reliable shrink wrapping line for secondary packs, retail bundles, cartons, and promotional packs.",
    price: 165000,
    stock: 6,
    images: [machineImages[0]],
    category: "Shrink Wrapping Machines",
    featured: false,
    visible: true,
    created_at: new Date().toISOString(),
  },
];

export const industries = [
  "Food processing",
  "Pharmaceuticals",
  "Textiles",
  "Engineering goods",
  "E-commerce fulfillment",
  "FMCG manufacturing",
];

export const testimonials = [
  {
    name: "Plant Head, FMCG Manufacturer",
    quote:
      "Nutan Industrial Pack helped us standardize dispatch packaging and reduced machine downtime during peak loading.",
  },
  {
    name: "Procurement Manager, Export Unit",
    quote:
      "Their product guidance was practical, pricing was transparent, and installation support was handled professionally.",
  },
  {
    name: "Operations Lead, Food Processor",
    quote:
      "The vacuum packaging machine improved our batch consistency and gave the team a much cleaner workflow.",
  },
];

export const defaultSiteSettings: SiteSettings = {
  company_name: "Nutan Industrial Pack",
  logo_text: "NIP",
  logo_url: "",
  tagline: "Packaging Systems",
  owner_name: "Amit Maheshwari",
  phone: "+91 9795438366",
  whatsapp_phone: "919795438366",
  email: "nutanindpack@gmail.com",
  address: "26/133 Kedar Mahal Kamla Tower, 208001 Kanpur",
  map_query: "26/133 Kedar Mahal Kamla Tower 208001 Kanpur",
  hero_eyebrow: "Industrial packaging machines",
  hero_title: "Nutan Industrial Pack",
  hero_intro:
    "Premium packaging systems, consumables, and responsive service for factories that need reliable output, clear pricing, and practical technical guidance.",
  hero_image: machineImages[0],
  hero_badge_title: "Plant-ready supply",
  hero_badge_text:
    "Machines, consumables, setup support, and repeat service from one industrial packaging partner.",
  cta_title: "Share your packaging requirement.",
  cta_text:
    "Send machine type, product dimensions, pack weight, daily output, and delivery location. We will respond with suitable options.",
  about_intro:
    "Nutan Industrial Pack supplies packaging machines and consumables to manufacturers, processors, exporters, and fulfillment teams that need production-friendly equipment without inflated complexity.",
  about_image: machineImages[1],
  category_images: Object.fromEntries(
    productCategories.map((category) => [category.name, category.image]),
  ),
  gallery_images: machineImages,
  industries,
  testimonials,
};

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
