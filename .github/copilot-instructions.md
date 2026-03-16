# Copilot / AI agent instructions

Purpose: help AI contributors be productive in this Next.js + Supabase portfolio site.

- **Big picture**: This is a Next.js (app router) site using Tailwind for styling and Supabase for storage and DB. The UI lives under `app/` (app router), reusable UI in `components/`, and server endpoints under `app/api/`.

- **Key service boundaries**:
  - Client UI: `components/*`, `app/*` React components. Components that use browser APIs or React state include `"use client"` at the top (example: `components/UploadForm.tsx`).
  - Server/API: `app/api/*.ts` export handlers (e.g. `POST`) and run on the server. Example: `app/api/upload.ts` handles multipart uploads, writes files to Supabase Storage and inserts rows into `photos` table.
  - Shared helpers: `lib/supabase.ts` exports the Supabase client; `lib/auth.ts` currently empty (no standardized auth helpers yet).

- **Data flows / examples**:
  - Upload flow: `components/UploadForm.tsx` (client) POSTs a `FormData` multipart to `/api/upload`.
    - `app/api/upload.ts` reads `formData()`, uploads files to Supabase Storage (`from('photos').upload(filePath, file)`), then inserts DB records with `url` and `category_id`.
    - File naming convention: `${Date.now()}-${file.name}`; public object URL pattern used in the code: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/photos/${filePath}`.
  - Photo display: `components/MasonryGrid.tsx` expects `photos` with `{id, url}` and uses simple responsive CSS columns.

- **Environment & secrets**:
  - Required env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (used in `lib/supabase.ts`).
  - When deploying (Vercel recommended), set those env vars and ensure the Supabase storage bucket `photos` exists and is public for the current URL pattern.

- **Conventions & patterns to follow**:
  - Use the app router conventions: default server components in `app/`; mark files with `"use client"` only when necessary (state, event handlers, file inputs).
  - Keep storage and DB logic inside server code (`app/api/*`), not client code. Reuse `lib/supabase.ts` for all Supabase interactions.
  - Category IDs are hard-coded in `components/UploadForm.tsx` (1: Fashion, 2: Beauty, 3: Brand, 4: Portrait). Changing categories requires syncing UI options and DB `category_id` semantics.

- **Developer workflows / commands**:
  - Local dev: `npm run dev` (or `pnpm dev` / `yarn dev`) — standard Next dev server.
  - Build: `npm run build`; start production preview: `npm run start`.
  - Lint: `npm run lint` (project uses ESLint + `eslint-config-next`).

- **Files to inspect for changes**:
  - `app/api/upload.ts` — canonical upload handler (example implementation).
  - `components/UploadForm.tsx` — client form that POSTs multipart FormData.
  - `lib/supabase.ts` — Supabase client creation (single source of truth).
  - `components/MasonryGrid.tsx` — photo rendering pattern.

- **Where to be cautious / TODOs**:
  - `lib/auth.ts`, `components/AdminNav.tsx`, and several `app/admin/*` pages are empty — avoid assumptions about auth or admin UX; add auth flows only after coordinating approach (Supabase auth vs custom).
  - `app/api/photos.ts` and `app/api/delete.ts` are placeholders/empty — implement read/delete server logic consistent with `upload.ts` style.

- **Concrete examples for quick tasks**:
  - To implement a photos list endpoint: follow `upload.ts` style — query Supabase `photos` table in a server handler and return JSON array of `{id, url, category_id}`.
  - To add a category: add an `<option>` to `components/UploadForm.tsx` and ensure DB usage aligns with the new `category_id`.

If anything in these notes is unclear or you'd like more detail (example PRs, test commands, or a scaffold for `photos.ts` / `delete.ts`), tell me which part to expand. I'll iterate.
