-- Run this once in Supabase: SQL Editor → New query → paste → Run.
-- Before you run it, change owner@example.com (2 places) to the owner's login email, in small letters.

-- The "Our work" photos. Anyone can see them, only the owner can change them.
create table work (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  title_ta text not null,
  title_en text not null default '',
  tag_ta text not null default '',
  tag_en text not null default '',
  created_at timestamptz not null default now()
);

alter table work enable row level security;

create policy "Anyone can see the photos" on work
  for select using (true);

create policy "Only the owner can change the photos" on work
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'kirubakaranzxzmsd07@gmail.com');

grant select on work to anon, authenticated;
grant insert, update, delete on work to authenticated;

-- The photo files. Anyone can look at them, only the owner can upload or delete.
insert into storage.buckets (id, name, public) values ('work', 'work', true);

create policy "Only the owner can change the photo files" on storage.objects
  for all to authenticated
  using (bucket_id = 'work' and (auth.jwt() ->> 'email') = 'kirubakaranzxzmsd07@gmail.com');
