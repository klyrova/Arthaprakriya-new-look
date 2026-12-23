# Arthaprakriya

A standalone TanStack Start application with direct Supabase configuration.

## Supabase setup

Copy `.env.example` to `.env.local` and set:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Run `supabase/migrations/20261223_complete_cms.sql` in the Supabase SQL Editor.
Never place a Supabase service-role key in a `VITE_*` variable or frontend code.

## Development

Install Node.js and npm, then run:

```sh
npm install
npm run dev
```
