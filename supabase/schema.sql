-- Run this once in the Supabase SQL editor.

create table if not exists public.people (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  doc jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.days (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  doc jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default current_date,
  n int not null default 0,
  primary key (user_id, day)
);

alter table public.people enable row level security;
alter table public.days enable row level security;
alter table public.admins enable row level security;
alter table public.usage enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- people: each person reads and writes their own row; admins can read all rows (summary only)
drop policy if exists people_select on public.people;
create policy people_select on public.people for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists people_insert on public.people;
create policy people_insert on public.people for insert with check (user_id = auth.uid());
drop policy if exists people_update on public.people;
create policy people_update on public.people for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- days (scenarios, answers, feedback): private to each person, admins cannot read them
drop policy if exists days_select on public.days;
create policy days_select on public.days for select using (user_id = auth.uid());
drop policy if exists days_insert on public.days;
create policy days_insert on public.days for insert with check (user_id = auth.uid());
drop policy if exists days_update on public.days;
create policy days_update on public.days for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- admins: a person can see whether they themselves are an admin
drop policy if exists admins_select on public.admins;
create policy admins_select on public.admins for select using (user_id = auth.uid());

-- usage: no direct access; the function below is the only way in
create or replace function public.bump_usage(p_limit int) returns int
language plpgsql security definer set search_path = public as $$
declare c int;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  insert into public.usage (user_id, day, n) values (auth.uid(), current_date, 1)
  on conflict (user_id, day) do update set n = public.usage.n + 1
  returning n into c;
  if c > p_limit then raise exception 'daily_limit'; end if;
  return c;
end $$;

revoke all on function public.bump_usage(int) from public, anon;
grant execute on function public.bump_usage(int) to authenticated;

-- Refunds: a failed AI call can be taken off the daily count, but only by the server function,
-- which knows the secret. Set it once (see README); with no secret set, nothing can be refunded.
create table if not exists public.server_secret (
  id boolean primary key default true check (id),
  secret text not null check (length(secret) >= 20)
);
alter table public.server_secret enable row level security; -- no policies: nobody can read it

create or replace function public.refund_usage(p_secret text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not exists (select 1 from public.server_secret where secret = p_secret) then
    raise exception 'not_allowed';
  end if;
  update public.usage set n = greatest(n - 1, 0) where user_id = auth.uid() and day = current_date;
end $$;

revoke all on function public.refund_usage(text) from public, anon;
grant execute on function public.refund_usage(text) to authenticated;
