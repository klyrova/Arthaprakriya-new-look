# Project Development Notes

- Keep the application independent of Lovable-specific runtime and database tooling.
- Use `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for browser Supabase access.
- Never place the Supabase service-role key in browser code or `VITE_*` variables.
- Server-only secrets may be read from non-public environment variables.
- Admin route guards are UX aids only; database security must be enforced with Supabase RLS.
