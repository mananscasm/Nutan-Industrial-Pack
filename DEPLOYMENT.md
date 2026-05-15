# Deployment

Use Netlify Free for the frontend and Supabase Free for the database, inquiries,
product storage, and admin-managed homepage settings.

## 1. Supabase

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Create a public storage bucket named `product-images`.
4. Copy these values from Supabase:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## 2. Netlify

1. Push this project to GitHub.
2. In Netlify, create a new site from the GitHub repo.
3. Netlify will read `netlify.toml`.

Build settings:

```text
Build command: npm run build
Publish directory: .next
```

Environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAIL=
ADMIN_PASSWORD=
ADMIN_SESSION_SECRET=
NETLIFY_NEXT_SKEW_PROTECTION=true
```

Use a long random value for `ADMIN_SESSION_SECRET`.

## 3. After Deploy

Public site:

```text
https://your-site.netlify.app
```

Admin:

```text
https://your-site.netlify.app/admin/login
```

## 4. Keep It Smooth On Free Hosting

- Upload compressed images, ideally under 300-500 KB.
- Keep the homepage gallery small.
- Do not upload videos to Supabase storage.
- Use WhatsApp for lead conversion instead of heavy chat widgets.
- Keep Netlify auto recharge off if you want a hard free limit.
