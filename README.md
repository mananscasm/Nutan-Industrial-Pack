# Nutan Industrial Pack

Industrial B2B website for Nutan Industrial Pack, built with Next.js App Router, Tailwind CSS, Framer Motion, and Supabase.

## Features

- Homepage, About, Products, Contact, and dynamic product detail pages
- Admin dashboard for products, inquiries, categories, and homepage content
- Inquiry forms with Supabase storage
- WhatsApp floating button
- SEO metadata, sitemap, robots file, loading state, and not-found page
- Mobile responsive layout and smooth animations

## Local development

```powershell
npm.cmd install
npm.cmd run dev -- --port 3000
```

Open:

```text
http://localhost:3000
```

## Admin

```text
http://localhost:3000/admin/login
```

Default local admin credentials:

```text
Email: admin@nutanindustrialpack.com
Password: admin12345
```

## Supabase

Run `supabase/schema.sql` in your Supabase SQL editor and create a public storage bucket named `product-images`.

Required environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
ADMIN_EMAIL
ADMIN_PASSWORD
ADMIN_SESSION_SECRET
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md).
