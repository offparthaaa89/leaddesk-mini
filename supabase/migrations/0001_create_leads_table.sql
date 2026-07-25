-- =====================================================
-- 1. LEADS TABLE
-- =====================================================

create table public.leads (
  id uuid primary key default gen_random_uuid(),

  name text not null
    constraint leads_name_length_check
    check (char_length(trim(name)) between 2 and 100),

  email text not null
    constraint leads_email_length_check
    check (char_length(trim(email)) between 3 and 254),

  budget_range text not null
    constraint leads_budget_range_check
    check (
      budget_range in (
        'Under $1,000',
        '$1,000–$3,000',
        '$3,000–$5,000',
        '$5,000–$10,000',
        '$10,000+'
      )
    ),

  message text not null
    constraint leads_message_length_check
    check (char_length(trim(message)) between 10 and 2000),

  status text not null default 'new'
    constraint leads_status_check
    check (status in ('new', 'contacted', 'closed')),

  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);


-- =====================================================
-- 2. AUTOMATIC UPDATED_AT TIMESTAMP
-- =====================================================

create or replace function public.set_leads_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_leads_updated_at
before update on public.leads
for each row
execute function public.set_leads_updated_at();


-- =====================================================
-- 3. INDEXES
-- =====================================================

create index leads_created_at_idx
on public.leads (created_at desc);

create index leads_status_idx
on public.leads (status);


-- =====================================================
-- 4. ROW LEVEL SECURITY
-- =====================================================

alter table public.leads enable row level security;


-- =====================================================
-- 5. EXPLICIT DATA API PERMISSIONS
-- =====================================================

grant usage on schema public to anon, authenticated;

revoke all privileges
on table public.leads
from anon, authenticated;

grant insert (name, email, budget_range, message)
on table public.leads
to anon, authenticated;

grant select
on table public.leads
to authenticated;

grant update (status)
on table public.leads
to authenticated;


-- =====================================================
-- 6. ROW LEVEL SECURITY POLICIES
-- =====================================================

create policy "Public users can submit leads"
on public.leads
for insert
to anon, authenticated
with check (status = 'new');

create policy "Authenticated admins can view leads"
on public.leads
for select
to authenticated
using (true);

create policy "Authenticated admins can update lead status"
on public.leads
for update
to authenticated
using (true)
with check (status in ('new', 'contacted', 'closed'));