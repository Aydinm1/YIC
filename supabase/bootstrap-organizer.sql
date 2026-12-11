-- Run as the database owner in Supabase SQL Editor, after the schema and seed.
-- Replace both values below, or use scripts/prepare-supabase-setup.mjs.
do $bootstrap$
declare
  organizer_email text := lower(trim('__ORGANIZER_EMAIL__'));
  organizer_name text := trim('__ORGANIZER_NAME__');
begin
  if organizer_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
     or organizer_email like '%__ORGANIZER_%' then
    raise exception 'Replace the organizer email with the actual Google sign-in email.';
  end if;
  if organizer_name = '' or organizer_name = '__ORGANIZER_NAME__' then
    raise exception 'Replace the organizer name.';
  end if;
  if not exists(select 1 from public.events where id='20260000-0000-0000-0000-000000000001') then
    raise exception 'Run the YIC schema and seed before bootstrapping an organizer.';
  end if;
  insert into public.roster as existing(event_id,email,name,roles)
  values('20260000-0000-0000-0000-000000000001',organizer_email,organizer_name,array['organizer'])
  on conflict(event_id,email) do update set
    name=excluded.name, active=true,
    roles=case when 'organizer'=any(existing.roles) then existing.roles else array_append(existing.roles,'organizer') end;
end
$bootstrap$;
