-- Musaafir Diaries production schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  ref_code text not null unique,
  full_name text not null,
  mobile text not null,
  email text not null,
  destination text not null,
  trip text not null,
  preferred_date date,
  travellers integer not null default 1 check (travellers between 1 and 30),
  message text not null default '',
  status text not null default 'New' check (status in ('New','Contacted','Follow-up Required','Interested','Confirmed','Not Interested')),
  consent boolean not null default false,
  internal_notes text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner','editor','sales')),
  created_at timestamptz not null default now()
);
-- Service-role server endpoints access these tables. Browser users receive no direct table access.
alter table public.enquiries enable row level security;
alter table public.admin_users enable row level security;
revoke all on public.enquiries from anon, authenticated;
revoke all on public.admin_users from anon, authenticated;
-- After creating an admin in Supabase Authentication, allow-list that user's UUID:
-- insert into public.admin_users (user_id, role) values ('AUTH_USER_UUID', 'owner');
