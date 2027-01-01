-- ============================================================================
-- Super Goal 2 (Grade 8 English Review) — Supabase Database Setup
-- Paste this entire file into Supabase Dashboard -> SQL Editor -> Run
-- Privacy: Row Level Security (RLS) allows visitors ONLY to submit (INSERT).
-- Emails, phone numbers, and student/teacher data CANNOT be read by visitors;
-- ONLY you can view/export them inside your Supabase Table Editor.
-- ============================================================================

-- 1. Optional Student & Teacher Registrations (all personal fields optional)
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  role text default 'طالب',
  full_name text,
  email text,
  phone text,
  newsletter_opt_in boolean default false,
  app_version text,
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

drop policy if exists "allow_public_insert_registrations" on public.registrations;
create policy "allow_public_insert_registrations"
  on public.registrations
  for insert
  to anon, authenticated
  with check (true);

-- Explicitly NO select/update/delete policies for anon:
-- Visitors can NEVER read other people's emails or phone numbers.

-- 2. Private Newsletter Subscribers (emails hidden from everyone except owner)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text default 'footer',
  app_version text,
  created_at timestamptz not null default now()
);

create unique index if not exists newsletter_subscribers_email_lower_idx
  on public.newsletter_subscribers (lower(email));

alter table public.newsletter_subscribers enable row level security;

drop policy if exists "allow_public_insert_newsletter" on public.newsletter_subscribers;
create policy "allow_public_insert_newsletter"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (char_length(trim(email)) >= 5 and position('@' in email) > 1);

-- 3. Ratings (1-5) & Written Feedback
create table if not exists public.feedback_entries (
  id uuid primary key default gen_random_uuid(),
  entry_kind text not null default 'feedback', -- 'feedback' or 'rating'
  category text,
  unit_label text,
  stars smallint check (stars is null or (stars >= 1 and stars <= 5)),
  message text,
  has_voice_note boolean default false,
  app_version text,
  created_at timestamptz not null default now()
);

alter table public.feedback_entries enable row level security;

drop policy if exists "allow_public_insert_feedback" on public.feedback_entries;
create policy "allow_public_insert_feedback"
  on public.feedback_entries
  for insert
  to anon, authenticated
  with check (true);

-- 4. Visit Counter Table (atomic counter, read/write only via safe RPCs)
create table if not exists public.site_stats (
  stat_key text primary key,
  stat_value bigint not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.site_stats (stat_key, stat_value)
values ('visits', 0)
on conflict (stat_key) do nothing;

alter table public.site_stats enable row level security;

-- 5. Safe RPC: Increment visit counter by 1 and return new count
create or replace function public.increment_visit()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_total bigint;
begin
  insert into public.site_stats (stat_key, stat_value, updated_at)
  values ('visits', 1, now())
  on conflict (stat_key)
  do update set
    stat_value = public.site_stats.stat_value + 1,
    updated_at = now()
  returning stat_value into new_total;

  return new_total;
end;
$$;

grant execute on function public.increment_visit() to anon, authenticated;

-- 6. Safe RPC: Return ONLY aggregate counts (ZERO emails or personal data!)
create or replace function public.get_owner_counts()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_visits bigint;
  v_regs bigint;
  v_news bigint;
  v_ratings bigint;
begin
  select coalesce(stat_value, 0) into v_visits
    from public.site_stats where stat_key = 'visits';
  select count(*) into v_regs from public.registrations;
  select count(*) into v_news from public.newsletter_subscribers;
  select count(*) into v_ratings from public.feedback_entries where entry_kind = 'rating';

  return jsonb_build_object(
    'visits', coalesce(v_visits, 0),
    'registrations', coalesce(v_regs, 0),
    'newsletter', coalesce(v_news, 0),
    'ratings', coalesce(v_ratings, 0)
  );
end;
$$;

grant execute on function public.get_owner_counts() to anon, authenticated;

-- 7. Student Active Study-Time & Section/Unit Impact Analytics (privacy-safe: no PII required)
create table if not exists public.study_usage_logs (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  device_id text,
  role text default 'طالب',
  app_version text,
  total_seconds integer not null default 0 check (total_seconds >= 0 and total_seconds <= 86400),
  sec_home integer not null default 0,
  sec_conversation integer not null default 0,
  sec_vocab integer not null default 0,
  sec_grammar integer not null default 0,
  sec_extras integer not null default 0,
  sec_quiz integer not null default 0,
  unit_seconds jsonb not null default '{}'::jsonb,
  events jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists study_usage_logs_created_at_idx
  on public.study_usage_logs (created_at desc);

alter table public.study_usage_logs enable row level security;

drop policy if exists "allow_public_insert_study_usage" on public.study_usage_logs;
create policy "allow_public_insert_study_usage"
  on public.study_usage_logs
  for insert
  to anon, authenticated
  with check (total_seconds > 0 and total_seconds <= 86400);

grant insert on table public.study_usage_logs to anon, authenticated;

-- 8. Safe RPC: Aggregate study time by section, unit, and engagement metrics (ZERO PII)
create or replace function public.get_owner_analytics()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_total_seconds bigint := 0;
  v_sessions bigint := 0;
  v_devices bigint := 0;
  v_sec_home bigint := 0;
  v_sec_conv bigint := 0;
  v_sec_vocab bigint := 0;
  v_sec_grammar bigint := 0;
  v_sec_extras bigint := 0;
  v_sec_quiz bigint := 0;
  v_units jsonb := '{}'::jsonb;
  v_events jsonb := '{}'::jsonb;
begin
  select
    coalesce(sum(total_seconds), 0),
    count(distinct session_id),
    count(distinct coalesce(nullif(device_id, ''), session_id)),
    coalesce(sum(sec_home), 0),
    coalesce(sum(sec_conversation), 0),
    coalesce(sum(sec_vocab), 0),
    coalesce(sum(sec_grammar), 0),
    coalesce(sum(sec_extras), 0),
    coalesce(sum(sec_quiz), 0)
  into
    v_total_seconds, v_sessions, v_devices,
    v_sec_home, v_sec_conv, v_sec_vocab, v_sec_grammar, v_sec_extras, v_sec_quiz
  from public.study_usage_logs;

  select coalesce(jsonb_object_agg(u_key, u_sum), '{}'::jsonb)
  into v_units
  from (
    select key as u_key, sum((value)::bigint) as u_sum
    from public.study_usage_logs, jsonb_each_text(unit_seconds)
    where value ~ '^[0-9]+$'
    group by key
  ) u_agg;

  select coalesce(jsonb_object_agg(e_key, e_sum), '{}'::jsonb)
  into v_events
  from (
    select key as e_key, sum((value)::bigint) as e_sum
    from public.study_usage_logs, jsonb_each_text(events)
    where value ~ '^[0-9]+$'
    group by key
  ) e_agg;

  return jsonb_build_object(
    'totalSeconds', v_total_seconds,
    'sessions', v_sessions,
    'devices', v_devices,
    'bySection', jsonb_build_object(
      'home', v_sec_home,
      'conversation', v_sec_conv,
      'vocab', v_sec_vocab,
      'grammar', v_sec_grammar,
      'extras', v_sec_extras,
      'quiz', v_sec_quiz
    ),
    'byUnit', v_units,
    'events', v_events
  );
end;
$$;

grant execute on function public.get_owner_analytics() to anon, authenticated;

