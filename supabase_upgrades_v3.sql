-- =====================================================================
-- CivicQuest by RDN — Upgrades v3 SQL Migration
-- Run this once in your Supabase SQL Editor to enable cross-device sync
-- for: (1) Guild Renaming, (2) Previous Quiz Archive, (3) Pop-Up Modals
-- =====================================================================

-- 1. Key-value settings store (for quiz archive & guild names)
create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

-- 2. Teacher pop-up announcements table
create table if not exists public.teacher_announcements (
  id text primary key,
  title text not null,
  message text not null,
  category text not null default 'announcement',
  action_label text default '',
  action_tab text default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.teacher_announcements enable row level security;

-- =====================================================================
-- 3. Guild Name Sync & Bulk Rename RPCs
-- =====================================================================

create or replace function public.get_guild_names()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_val jsonb;
begin
  select value into v_val
  from public.app_settings
  where key = 'guild_names';

  if v_val is null or jsonb_typeof(v_val) <> 'array' then
    return '["Group 1","Group 2","Group 3","Group 4","Group 5","Group 6","Group 7","Group 8"]'::jsonb;
  end if;

  return v_val;
end;
$$;

create or replace function public.rename_guild(
  p_old_name text,
  p_new_name text,
  p_guild_names jsonb default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer := 0;
  v_clean_old text := trim(coalesce(p_old_name, ''));
  v_clean_new text := trim(coalesce(p_new_name, ''));
begin
  if v_clean_old = '' or v_clean_new = '' then
    return jsonb_build_object('ok', false, 'error', 'Guild names cannot be empty.');
  end if;

  update public.students
  set guild = v_clean_new,
      updated_at = now()
  where guild = v_clean_old;

  get diagnostics v_count = row_count;

  if p_guild_names is not null and jsonb_typeof(p_guild_names) = 'array' then
    insert into public.app_settings (key, value, updated_at)
    values ('guild_names', p_guild_names, now())
    on conflict (key) do update
      set value = excluded.value,
          updated_at = now();
  end if;

  return jsonb_build_object(
    'ok', true,
    'updated_count', v_count
  );
end;
$$;

-- =====================================================================
-- 4. Previous Quiz Archive RPCs
-- =====================================================================

create or replace function public.get_quiz_archive()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_val jsonb;
begin
  select value into v_val
  from public.app_settings
  where key = 'quiz_archive';

  if v_val is null or jsonb_typeof(v_val) <> 'array' then
    return '[]'::jsonb;
  end if;

  return v_val;
end;
$$;

create or replace function public.save_quiz_archive(p_quizzes jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.app_settings (key, value, updated_at)
  values ('quiz_archive', coalesce(p_quizzes, '[]'::jsonb), now())
  on conflict (key) do update
    set value = excluded.value,
        updated_at = now();

  return jsonb_build_object('ok', true);
end;
$$;

-- =====================================================================
-- 5. Teacher Pop-Up Announcements RPCs
-- =====================================================================

create or replace function public.get_active_announcements()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  return coalesce((
    select jsonb_agg(
      jsonb_build_object(
        'id', a.id,
        'title', a.title,
        'message', a.message,
        'category', a.category,
        'action_label', a.action_label,
        'action_tab', a.action_tab,
        'is_active', a.is_active,
        'created_at', a.created_at
      )
      order by a.created_at desc
    )
    from public.teacher_announcements a
    where a.is_active = true
  ), '[]'::jsonb);
end;
$$;

create or replace function public.get_all_announcements()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  return coalesce((
    select jsonb_agg(
      jsonb_build_object(
        'id', a.id,
        'title', a.title,
        'message', a.message,
        'category', a.category,
        'action_label', a.action_label,
        'action_tab', a.action_tab,
        'is_active', a.is_active,
        'created_at', a.created_at
      )
      order by a.created_at desc
    )
    from public.teacher_announcements a
  ), '[]'::jsonb);
end;
$$;

create or replace function public.save_teacher_announcement(p_announcement jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.teacher_announcements (
    id, title, message, category, action_label, action_tab, is_active, created_at
  )
  values (
    coalesce(nullif(trim(p_announcement->>'id'), ''), 'ann-' || extract(epoch from now())::bigint::text),
    coalesce(p_announcement->>'title', ''),
    coalesce(p_announcement->>'message', ''),
    coalesce(nullif(trim(p_announcement->>'category'), ''), 'announcement'),
    coalesce(p_announcement->>'action_label', ''),
    coalesce(p_announcement->>'action_tab', ''),
    coalesce((p_announcement->>'is_active')::boolean, true),
    coalesce((p_announcement->>'created_at')::timestamptz, now())
  )
  on conflict (id) do update
    set title = excluded.title,
        message = excluded.message,
        category = excluded.category,
        action_label = excluded.action_label,
        action_tab = excluded.action_tab,
        is_active = excluded.is_active;

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.delete_teacher_announcement(p_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.teacher_announcements where id = p_id;
  return jsonb_build_object('ok', true);
end;
$$;

-- Permissions for anon/authenticated clients
grant execute on function public.get_guild_names() to anon, authenticated;
grant execute on function public.rename_guild(text, text, jsonb) to anon, authenticated;
grant execute on function public.get_quiz_archive() to anon, authenticated;
grant execute on function public.save_quiz_archive(jsonb) to anon, authenticated;
grant execute on function public.get_active_announcements() to anon, authenticated;
grant execute on function public.get_all_announcements() to anon, authenticated;
grant execute on function public.save_teacher_announcement(jsonb) to anon, authenticated;
grant execute on function public.delete_teacher_announcement(text) to anon, authenticated;
