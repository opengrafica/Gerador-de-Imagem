-- CurrículoJá — schema inicial (Supabase)
-- Execute no SQL Editor do Supabase ou via CLI.

create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  phone text,
  affiliate_code text unique,
  referred_by text,
  created_at timestamptz not null default now()
);

create table if not exists public.templates (
  id text primary key,
  name text not null,
  description text,
  accent text,
  active boolean not null default true
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  data jsonb not null,
  template_id text references public.templates(id),
  paid boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  resume_id uuid references public.resumes(id) on delete set null,
  amount numeric(10,2) not null,
  status text not null check (status in ('pending','approved','rejected','cancelled')),
  product text not null,
  coupon_code text,
  mp_payment_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.upsells (
  id text primary key,
  title text not null,
  description text,
  price numeric(10,2) not null,
  active boolean not null default true
);

create table if not exists public.analytics (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  meta jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

insert into public.templates (id, name, description, accent) values
  ('moderno','Moderno','Limpo e atual','#0f766e'),
  ('classico','Clássico','Tradicional e sóbrio','#1e293b'),
  ('executivo','Executivo','Para cargos sênior','#0b1f3a'),
  ('minimalista','Minimalista','Espaço e tipografia','#334155'),
  ('azul','Azul','Corporativo azul','#1d4ed8'),
  ('preto','Preto','Alto contraste','#111827'),
  ('criativo','Criativo','Destaque visual','#c2410c'),
  ('jovem-aprendiz','Jovem Aprendiz','Foco em potencial','#0891b2'),
  ('primeiro-emprego','Primeiro Emprego','Sem experiência','#15803d'),
  ('corporativo','Corporativo','Empresas e RH','#0e7490')
on conflict (id) do nothing;

insert into public.upsells (id, title, description, price) values
  ('cover_letter','Carta de apresentação','Texto pronto para enviar com seu currículo.',4.90),
  ('linkedin','Perfil para LinkedIn','Headline, sobre e experiência otimizados.',9.90),
  ('complete_pack','Pacote Completo','Carta + LinkedIn + revisão extra com IA.',19.90)
on conflict (id) do nothing;

alter table public.users enable row level security;
alter table public.resumes enable row level security;
alter table public.payments enable row level security;
alter table public.templates enable row level security;
alter table public.upsells enable row level security;
alter table public.analytics enable row level security;

create policy "templates_public_read" on public.templates for select using (true);
create policy "upsells_public_read" on public.upsells for select using (true);

-- Em produção, amarre policies ao auth.uid().
-- Demo: permita leitura/escrita autenticada genérica se usar Supabase Auth.
