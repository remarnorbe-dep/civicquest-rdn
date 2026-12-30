-- =====================================================================
-- CivicQuest by RDN — Multi-Classroom Full Isolation Patch (v5)
-- Run this in Supabase SQL Editor AFTER supabase_multiclass_v4.sql.
-- Safe & idempotent: uses CREATE OR REPLACE FUNCTION + IF NOT EXISTS.
-- Ensures newly created classrooms NEVER see students, quizzes,
-- lessons, modules, submissions, announcements, or nation scores
-- from 'default' or any other teacher's classroom.
-- =====================================================================

-- 1. Backfill safety: ensure classroom_id exists on tenant tables
alter table if exists public.students
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.modules
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.reviewers
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.weekly_quizzes
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.special_tasks
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.submissions
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.special_task_submissions
  add column if not exists classroom_id text not null default 'default';
alter table if exists public.teacher_announcements
  add column if not exists classroom_id text not null default 'default';

-- 2. Classroom-scoped Teacher Hub Student List (mirrors get_teacher_student_profiles)
create or replace function public.get_classroom_student_profiles(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  select coalesce(jsonb_agg(row_json order by full_name asc), '[]'::jsonb)
  into v_rows
  from (
    select
      s.full_name,
      to_jsonb(s) - 'pin_code'
      || jsonb_build_object(
        'quiz_count', (
          select count(*)::int from public.submissions sub
          where sub.student_id = s.id and sub.activity_type = 'quiz'
        ),
        'quest_count', (
          select count(*)::int from public.submissions sub
          where sub.student_id = s.id and sub.activity_type = 'task'
        )
      ) as row_json
    from public.students s
    where s.classroom_id = v_class
  ) t;
  return v_rows;
end;
$$;

-- 3. Classroom-scoped Nation Score Leaderboard
create or replace function public.get_classroom_nation_leaderboard(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  if to_regclass('public.nation_states') is null then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(row_json order by nation_score desc), '[]'::jsonb)
  into v_rows
  from (
    select
      coalesce(ns.nation_score, 0) as nation_score,
      jsonb_build_object(
        'id', s.id,
        'full_name', s.full_name,
        'section', s.section,
        'guild', s.guild,
        'nation_score', coalesce(ns.nation_score, 0),
        'lipunan_index', coalesce(ns.lipunan_index, 0),
        'mamamayan_index', coalesce(ns.mamamayan_index, 0)
      ) as row_json
    from public.students s
    inner join public.nation_states ns on ns.student_id = s.id
    where s.classroom_id = v_class
  ) t;
  return v_rows;
end;
$$;

-- 4. Classroom-scoped Quest Submissions for Teacher Review
create or replace function public.get_classroom_quest_submissions(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  select coalesce(jsonb_agg(row_json order by created_at desc), '[]'::jsonb)
  into v_rows
  from (
    select
      sub.created_at,
      to_jsonb(sub) || jsonb_build_object(
        'student_name', coalesce(s.full_name, sub.student_id),
        'student_section', coalesce(s.section, '')
      ) as row_json
    from public.submissions sub
    inner join public.students s on s.id = sub.student_id
    where s.classroom_id = v_class
      and sub.activity_type = 'task'
  ) t;
  return v_rows;
end;
$$;

-- 5. Classroom-scoped Special Task Submissions for Teacher Review
create or replace function public.get_classroom_special_task_subs(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  if to_regclass('public.special_task_submissions') is null then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(to_jsonb(st) order by st.created_at desc), '[]'::jsonb)
  into v_rows
  from public.special_task_submissions st
  inner join public.students s on s.id = st.student_id
  where s.classroom_id = v_class;
  return v_rows;
end;
$$;

-- 6. Classroom-scoped Special Tasks
create or replace function public.get_classroom_special_tasks(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  if to_regclass('public.special_tasks') is null then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(to_jsonb(st) order by st.created_at desc), '[]'::jsonb)
  into v_rows
  from public.special_tasks st
  where st.classroom_id = v_class;
  return v_rows;
end;
$$;

-- 7. Classroom-scoped Announcements
create or replace function public.get_classroom_announcements(
  p_classroom_id text,
  p_active_only boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  if to_regclass('public.teacher_announcements') is null then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(to_jsonb(a) order by a.created_at desc), '[]'::jsonb)
  into v_rows
  from public.teacher_announcements a
  where a.classroom_id = v_class
    and (not p_active_only or a.is_active = true);
  return v_rows;
end;
$$;

-- 8. Grant execute permissions to anon & authenticated roles
grant execute on function public.get_classroom_student_profiles(text) to anon, authenticated;
grant execute on function public.get_classroom_nation_leaderboard(text) to anon, authenticated;
grant execute on function public.get_classroom_quest_submissions(text) to anon, authenticated;
grant execute on function public.get_classroom_special_task_subs(text) to anon, authenticated;
grant execute on function public.get_classroom_special_tasks(text) to anon, authenticated;
grant execute on function public.get_classroom_announcements(text, boolean) to anon, authenticated;
