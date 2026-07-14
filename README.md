# Creek Boi Movement

## App structure

```text
app/
  page.tsx                 Home
  about/page.tsx           Mission and story
  gallery/page.tsx         Public local gallery
  registration/page.tsx    Member registration + browser photo storage
  admin/page.tsx           Development-only admin entry
  admin/dashboard/page.tsx Members approval + gallery uploader
components/                Shared UI, header, footer, ID card, count-up
lib/local-data.ts           Browser localStorage data layer
```

## Temporary local data mode

Firebase is temporarily disabled. Registrations, approvals, and gallery images are saved to the current browser's `localStorage`; this means they are not shared between devices and may be cleared by the browser.

## Run locally

1. Run `npm install`.
2. Run `npm run dev`.

Before production, replace `lib/local-data.ts` with a secure shared backend (such as Firebase, Supabase, or an API/database) and restore protected admin authentication.
