-- Student self-profile support. Review/run only if public.students is existing.
alter table public.students enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'students'
      and policyname = 'student read own profile'
  ) then
    execute 'create policy "student read own profile" on public.students
      for select to authenticated
      using (user_id = auth.uid())';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'students'
      and policyname = 'student insert own profile'
  ) then
    execute 'create policy "student insert own profile" on public.students
      for insert to authenticated
      with check (user_id = auth.uid())';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'students'
      and policyname = 'student update own profile'
  ) then
    execute 'create policy "student update own profile" on public.students
      for update to authenticated
      using (user_id = auth.uid())
      with check (user_id = auth.uid())';
  end if;
end $$;
