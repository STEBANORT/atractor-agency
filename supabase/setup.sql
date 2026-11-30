create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 nombre text not null, empresa text not null, correo text not null,
 telefono text not null, industria text not null, volumen text not null,
 servicio text not null, mensaje text not null, consentimiento boolean not null check (consentimiento)
);
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant insert, select on public.leads to service_role;
