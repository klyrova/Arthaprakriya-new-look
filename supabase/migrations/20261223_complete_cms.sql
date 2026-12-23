create extension if not exists pgcrypto;

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin','editor')),
  full_name text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin','editor')
  );
$$;

create table if not exists public.states (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.states add constraint states_name_unique unique (name);

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  state_id uuid references public.states(id) on delete set null,
  name text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  unique (state_id,name)
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table if not exists public.colleges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  city_id uuid references public.cities(id),
  location_text text,
  category_id uuid references public.categories(id),
  overview text,
  fee text,
  annual_fee_lakhs numeric(8,2),
  duration text,
  accreditation text,
  website text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.college_images (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  caption text,
  sort_order int not null default 0
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique,
  category_id uuid references public.categories(id),
  duration text,
  fee text,
  annual_fee_lakhs numeric(8,2),
  description text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.college_courses (
  college_id uuid references public.colleges(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  primary key (college_id, course_id)
);

create table if not exists public.counsellors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  specialty text,
  region text,
  experience text,
  image_path text,
  is_published boolean not null default true,
  sort_order int not null default 0
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text,
  city text,
  created_at timestamptz not null default now()
);

create table if not exists public.advisor_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  interest text,
  message text,
  college text,
  city text,
  counsellor_id uuid references public.counsellors(id),
  status text not null default 'New',
  quiz_answers jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.matching_steps (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table if not exists public.matching_options (
  id uuid primary key default gen_random_uuid(),
  step_id uuid not null references public.matching_steps(id) on delete cascade,
  label text not null,
  sort_order int not null default 0
);

create table if not exists public.matching_rules (
  id int primary key default 1 check (id = 1),
  study_weight int not null default 45,
  location_weight int not null default 30,
  budget_weight int not null default 25,
  recommendations_count int not null default 4,
  check (study_weight + location_weight + budget_weight = 100)
);

create table if not exists public.site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  is_active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order int not null default 0
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quote text not null,
  image_path text,
  is_published boolean not null default true,
  sort_order int not null default 0
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_path text,
  is_published boolean not null default true,
  sort_order int not null default 0
);

create index if not exists colleges_city_idx on public.colleges(city_id);
create index if not exists colleges_category_idx on public.colleges(category_id);
create index if not exists courses_category_idx on public.courses(category_id);
create index if not exists enquiries_created_idx on public.advisor_enquiries(created_at desc);
create index if not exists matching_options_step_idx on public.matching_options(step_id);

alter table public.admin_profiles enable row level security;
alter table public.states enable row level security;
alter table public.cities enable row level security;
alter table public.categories enable row level security;
alter table public.colleges enable row level security;
alter table public.college_images enable row level security;
alter table public.courses enable row level security;
alter table public.college_courses enable row level security;
alter table public.counsellors enable row level security;
alter table public.students enable row level security;
alter table public.advisor_enquiries enable row level security;
alter table public.matching_steps enable row level security;
alter table public.matching_options enable row level security;
alter table public.matching_rules enable row level security;
alter table public.site_content enable row level security;
alter table public.announcements enable row level security;
alter table public.testimonials enable row level security;
alter table public.achievements enable row level security;

-- Public read policies
create policy "public read states" on public.states for select using (is_active);
create policy "public read cities" on public.cities for select using (is_active);
create policy "public read categories" on public.categories for select using (is_active);
create policy "public read published colleges" on public.colleges for select using (is_published);
create policy "public read college images" on public.college_images for select using (exists (select 1 from public.colleges c where c.id = college_id and c.is_published));
create policy "public read published courses" on public.courses for select using (is_published);
create policy "public read college courses" on public.college_courses for select using (true);
create policy "public read published counsellors" on public.counsellors for select using (is_published);
create policy "public read matching steps" on public.matching_steps for select using (is_active);
create policy "public read matching options" on public.matching_options for select using (exists (select 1 from public.matching_steps s where s.id = step_id and s.is_active));
create policy "public read matching rules" on public.matching_rules for select using (true);
create policy "public read site content" on public.site_content for select using (true);
create policy "public read announcements" on public.announcements for select using (is_active);
create policy "public read testimonials" on public.testimonials for select using (is_published);
create policy "public read achievements" on public.achievements for select using (is_published);

-- Authenticated admin CRUD
create policy "admin manage states" on public.states for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage cities" on public.cities for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage categories" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage colleges" on public.colleges for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage college images" on public.college_images for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage courses" on public.courses for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage college courses" on public.college_courses for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage counsellors" on public.counsellors for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage matching steps" on public.matching_steps for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage matching options" on public.matching_options for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage matching rules" on public.matching_rules for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage site content" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage announcements" on public.announcements for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage testimonials" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage achievements" on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admin read students" on public.students for select to authenticated using (public.is_admin() or user_id = auth.uid());
create policy "admin manage students" on public.students for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public submit enquiries" on public.advisor_enquiries for insert to anon, authenticated with check (true);
create policy "admin manage enquiries" on public.advisor_enquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read own profile" on public.admin_profiles for select to authenticated using (id = auth.uid());

insert into public.matching_rules (id) values (1) on conflict (id) do nothing;

insert into storage.buckets (id, name, public) values
  ('college-images','college-images',true),
  ('course-images','course-images',true),
  ('college-brochures','college-brochures',false),
  ('website-assets','website-assets',true),
  ('counsellor-images','counsellor-images',true)
on conflict (id) do update set public = excluded.public;

create policy "public read public storage" on storage.objects for select using (
  bucket_id in ('college-images','course-images','website-assets','counsellor-images')
);
create policy "admin manage public storage" on storage.objects for all to authenticated using (
  public.is_admin()
) with check (public.is_admin());
