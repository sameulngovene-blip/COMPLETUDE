-- =====================================================
-- COMPLETUDE — tabelas de encomendas e definições
-- Executar uma vez em: Supabase > SQL Editor > New query
-- Pode ser executado de novo sem estragar nada.
-- =====================================================

-- ---------- ENCOMENDAS ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

-- se a tabela já existia, estas linhas só acrescentam o que faltar
alter table public.orders add column if not exists customer_name text;
alter table public.orders add column if not exists customer_phone text;
alter table public.orders add column if not exists product_id text;
alter table public.orders add column if not exists product_name text;
alter table public.orders add column if not exists color text;
alter table public.orders add column if not exists size text;
alter table public.orders add column if not exists quantity integer not null default 1;
alter table public.orders add column if not exists unit_price numeric not null default 0;
alter table public.orders add column if not exists total numeric not null default 0;
alter table public.orders add column if not exists city text;
alter table public.orders add column if not exists neighborhood text;
alter table public.orders add column if not exists address text;
alter table public.orders add column if not exists delivery_date date;
alter table public.orders add column if not exists status text not null default 'pending';

alter table public.orders enable row level security;

drop policy if exists "Clientes criam encomendas" on public.orders;
create policy "Clientes criam encomendas"
  on public.orders for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Admin le encomendas" on public.orders;
create policy "Admin le encomendas"
  on public.orders for select
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');

drop policy if exists "Admin altera encomendas" on public.orders;
create policy "Admin altera encomendas"
  on public.orders for update
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7')
  with check (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');

drop policy if exists "Admin elimina encomendas" on public.orders;
create policy "Admin elimina encomendas"
  on public.orders for delete
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');


-- ---------- DEFINIÇÕES DA LOJA ----------
create table if not exists public.settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

alter table public.settings enable row level security;

drop policy if exists "Todos leem definicoes" on public.settings;
create policy "Todos leem definicoes"
  on public.settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin cria definicoes" on public.settings;
create policy "Admin cria definicoes"
  on public.settings for insert
  to authenticated
  with check (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');

drop policy if exists "Admin altera definicoes" on public.settings;
create policy "Admin altera definicoes"
  on public.settings for update
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7')
  with check (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');


-- ---------- ATIVIDADE DA LOJA (visitas, produtos vistos, pedidos) ----------
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  session_id text,
  event text not null,
  product_id text,
  product_name text,
  value numeric,
  source text,
  medium text,
  campaign text,
  referrer text
);

create index if not exists events_created_at_idx on public.events (created_at desc);

alter table public.events enable row level security;

drop policy if exists "Visitantes registam eventos" on public.events;
create policy "Visitantes registam eventos"
  on public.events for insert
  to anon, authenticated
  with check (
    char_length(event) <= 40
    and (session_id is null or char_length(session_id) <= 60)
    and (product_name is null or char_length(product_name) <= 200)
  );

drop policy if exists "Admin le eventos" on public.events;
create policy "Admin le eventos"
  on public.events for select
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');

drop policy if exists "Admin elimina eventos" on public.events;
create policy "Admin elimina eventos"
  on public.events for delete
  to authenticated
  using (auth.uid() = 'fa269859-c619-4e98-9106-490594d63aa7');
