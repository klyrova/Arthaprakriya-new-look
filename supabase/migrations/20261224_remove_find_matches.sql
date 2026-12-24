-- Remove Find Matches / college-matcher database objects.
-- Safe to run after 20261223_complete_cms.sql.

drop table if exists public.matching_options;
drop table if exists public.matching_steps;
drop table if exists public.matching_rules;

do $$
begin
  if to_regclass('public.advisor_enquiries') is not null then
    alter table public.advisor_enquiries drop column if exists quiz_answers;
  end if;
  if to_regclass('public.enquiries') is not null then
    alter table public.enquiries drop column if exists quiz_answers;
  end if;
end;
$$;
