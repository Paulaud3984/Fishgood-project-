create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  seller_name text not null,
  order_mode text not null,
  payment_method text not null,
  total_amount integer not null check (total_amount >= 0),
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.sales enable row level security;

create policy "Allow public insert during prototype"
on public.sales for insert
to anon
with check (true);

create policy "Allow public read during prototype"
on public.sales for select
to anon
using (true);
