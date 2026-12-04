-- Client reviews: run once in Supabase SQL Editor.
create table if not exists public.client_reviews (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 80),
 company text, country text,
 rating integer not null check (rating between 1 and 5),
 review text not null check (char_length(review) between 12 and 1200),
 consent boolean not null default false check (consent = true),
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(), moderated_at timestamptz
);
alter table public.client_reviews enable row level security;
drop policy if exists "Anyone can submit pending client reviews" on public.client_reviews;
create policy "Anyone can submit pending client reviews" on public.client_reviews for insert to anon, authenticated with check(status='pending' and consent=true);
drop policy if exists "Public can read approved client reviews" on public.client_reviews;
create policy "Public can read approved client reviews" on public.client_reviews for select to anon, authenticated using(status='approved');
drop policy if exists "Admins can manage all client reviews" on public.client_reviews;
create policy "Admins can manage all client reviews" on public.client_reviews for all to authenticated using(exists(select 1 from public.admin_users au where au.user_id=auth.uid())) with check(exists(select 1 from public.admin_users au where au.user_id=auth.uid()));
grant insert,select on public.client_reviews to anon,authenticated;
grant update,delete on public.client_reviews to authenticated;
