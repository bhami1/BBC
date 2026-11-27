create table if not exists public.latest_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  date date not null default current_date,
  image_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.latest_updates enable row level security;

grant select on public.latest_updates to anon, authenticated;
grant insert, update, delete on public.latest_updates to authenticated;

drop policy if exists "Public can read published updates" on public.latest_updates;
create policy "Public can read published updates"
  on public.latest_updates
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Admins can read all updates" on public.latest_updates;
create policy "Admins can read all updates"
  on public.latest_updates
  for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can create updates" on public.latest_updates;
create policy "Admins can create updates"
  on public.latest_updates
  for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can edit updates" on public.latest_updates;
create policy "Admins can edit updates"
  on public.latest_updates
  for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete updates" on public.latest_updates;
create policy "Admins can delete updates"
  on public.latest_updates
  for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists latest_updates_published_date_idx
  on public.latest_updates (is_published, date desc, created_at desc);

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'latest_updates'
    ) then
    alter publication supabase_realtime add table public.latest_updates;
  end if;
end;
$$;
