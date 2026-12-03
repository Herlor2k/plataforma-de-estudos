create table if not exists public.study_state (
  id integer primary key check (id = 1),
  version bigint not null default 0,
  payload jsonb not null
);
alter table public.study_state enable row level security;
revoke all on table public.study_state from anon, authenticated;
grant select, update, insert on table public.study_state to service_role;
insert into public.study_state (id, payload) values (1, '{}'::jsonb)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('study-maps', 'study-maps', false, 3145728,
  array['application/pdf', 'image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = 3145728,
  allowed_mime_types = excluded.allowed_mime_types;
