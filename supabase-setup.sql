-- Run this in Supabase SQL Editor. Your existing project may already have this table and policies.
create table if not exists public.portfolio_projects (
 id uuid primary key default gen_random_uuid(),
 niche text not null check (niche in ('Website Design','Graphic Design','Klaviyo & Email Marketing','AI UGC & Video Creation','Social Media Content','Workflow Automation')),
 title text not null,
 description text default '',
 tools text default '',
 cover_url text,
 gallery_urls text[] not null default '{}',
 video_url text,
 published boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.portfolio_projects enable row level security;
drop policy if exists "Public can view published portfolio projects" on public.portfolio_projects;
create policy "Public can view published portfolio projects" on public.portfolio_projects for select using (published = true);
drop policy if exists "Admins manage portfolio projects" on public.portfolio_projects;
create policy "Admins manage portfolio projects" on public.portfolio_projects for all to authenticated
using (exists (select 1 from public.admin_users au where au.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users au where au.user_id = auth.uid()));
insert into storage.buckets (id,name,public) values ('portfolio-media','portfolio-media',true)
on conflict (id) do update set public=true;
drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media" on storage.objects for select using (bucket_id='portfolio-media');
drop policy if exists "Admins upload portfolio media" on storage.objects;
create policy "Admins upload portfolio media" on storage.objects for insert to authenticated
with check (bucket_id='portfolio-media' and exists (select 1 from public.admin_users au where au.user_id=auth.uid()));
drop policy if exists "Admins update portfolio media" on storage.objects;
create policy "Admins update portfolio media" on storage.objects for update to authenticated
using (bucket_id='portfolio-media' and exists (select 1 from public.admin_users au where au.user_id=auth.uid()));
drop policy if exists "Admins delete portfolio media" on storage.objects;
create policy "Admins delete portfolio media" on storage.objects for delete to authenticated
using (bucket_id='portfolio-media' and exists (select 1 from public.admin_users au where au.user_id=auth.uid()));
