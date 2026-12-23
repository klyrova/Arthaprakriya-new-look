-- Colleges & Cities additive setup.
-- This script does not create or recreate application tables and does not delete data.
-- Run in Supabase SQL Editor after reviewing existing policies/constraints.

insert into storage.buckets (id, name, public)
values ('college-images', 'college-images', true)
on conflict (id) do update set name = excluded.name, public = true;

alter table public.states enable row level security;
alter table public.cities enable row level security;
alter table public.categories enable row level security;
alter table public.colleges enable row level security;
alter table public.college_images enable row level security;
alter table public.admin_profiles enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'states' and policyname = 'public read active states'
  ) then
    execute 'create policy "public read active states" on public.states for select using (is_active)';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'cities' and policyname = 'public read active cities'
  ) then
    execute 'create policy "public read active cities" on public.cities for select using (is_active)';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'categories' and policyname = 'public read active categories'
  ) then
    execute 'create policy "public read active categories" on public.categories for select using (is_active)';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'colleges' and policyname = 'public read published colleges'
  ) then
    execute 'create policy "public read published colleges" on public.colleges for select using (is_published)';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'college_images' and policyname = 'public read published college images'
  ) then
    execute 'create policy "public read published college images" on public.college_images for select using (
      exists (select 1 from public.colleges c where c.id = college_id and c.is_published)
    )';
  end if;

  if to_regclass('public.courses') is not null and not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'courses' and policyname = 'public read published courses'
  ) then
    execute 'create policy "public read published courses" on public.courses for select using (is_published)';
  end if;

  if to_regclass('public.college_courses') is not null and not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'college_courses' and policyname = 'public read college courses'
  ) then
    execute 'create policy "public read college courses" on public.college_courses for select using (true)';
  end if;
end $$;

do $$
begin
  if to_regclass('public.admin_profiles') is not null and not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'admin_profiles'
      and policyname = 'admin read own profile'
  ) then
    execute 'create policy "admin read own profile" on public.admin_profiles for select to authenticated using (id = auth.uid())';
  end if;
end $$;

do $$
declare
  policy_name text;
  table_name text;
begin
  foreach table_name in array array['states','cities','categories','colleges','college_images']
  loop
    policy_name := 'admin manage ' || table_name;
    if not exists (
      select 1 from pg_policies
      where schemaname = 'public' and tablename = table_name and policyname = policy_name
    ) then
      execute format(
        'create policy %I on public.%I for all to authenticated using (
          exists (
            select 1 from public.admin_profiles ap
            where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
          )
        ) with check (
          exists (
            select 1 from public.admin_profiles ap
            where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
          )
        )',
        policy_name,
        table_name
      );
    end if;
  end loop;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'public read college images'
  ) then
    execute 'create policy "public read college images" on storage.objects for select using (bucket_id = ''college-images'')';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'admin upload college images'
  ) then
    execute 'create policy "admin upload college images" on storage.objects for insert to authenticated
      with check (
        bucket_id = ''college-images''
        and exists (
          select 1 from public.admin_profiles ap
          where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
        )
      )';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'admin update college images'
  ) then
    execute 'create policy "admin update college images" on storage.objects for update to authenticated
      using (
        bucket_id = ''college-images''
        and exists (
          select 1 from public.admin_profiles ap
          where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
        )
      )
      with check (
        bucket_id = ''college-images''
        and exists (
          select 1 from public.admin_profiles ap
          where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
        )
      )';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and policyname = 'admin remove college images'
  ) then
    execute 'create policy "admin remove college images" on storage.objects for delete to authenticated
      using (
        bucket_id = ''college-images''
        and exists (
          select 1 from public.admin_profiles ap
          where ap.id = auth.uid() and ap.role in (''admin'', ''editor'')
        )
      )';
  end if;
end $$;
