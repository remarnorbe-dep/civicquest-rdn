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

-- 2. Classroom-scoped Teacher Hub Student List (full TeacherStudentProfile shape)
create or replace function public.get_classroom_student_profiles(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_has_nation boolean := to_regclass('public.nation_states') is not null;
  v_has_stask_subs boolean := to_regclass('public.special_task_submissions') is not null;
  v_has_stasks boolean := to_regclass('public.special_tasks') is not null;
  v_has_xp_adj boolean := to_regclass('public.xp_adjustments') is not null;
  v_rows jsonb := '[]'::jsonb;
begin
  select coalesce(jsonb_agg(row_json order by full_name asc), '[]'::jsonb)
  into v_rows
  from (
    select
      s.full_name,
      jsonb_build_object(
        'id', s.id,
        'student_code', coalesce(s.student_code, s.id),
        'full_name', s.full_name,
        'pin_code', coalesce(s.pin_code, ''),
        'section', coalesce(s.section, ''),
        'guild', coalesce(s.guild, 'Independent'),
        'xp', coalesce(s.xp, 0),
        'streak', coalesce(s.streak, 0),
        'integrity', case when v_has_nation then coalesce(ns.integrity, 0) else 0 end,
        'malasakit', case when v_has_nation then coalesce(ns.malasakit, 0) else 0 end,
        'foresight', case when v_has_nation then coalesce(ns.foresight, 0) else 0 end,
        'lipunan_index', case when v_has_nation then coalesce(ns.lipunan_index, 0) else 0 end,
        'mamamayan_index', case when v_has_nation then coalesce(ns.mamamayan_index, 0) else 0 end,
        'nation_score', case when v_has_nation then coalesce(ns.nation_score, 0) else 0 end,
        'updated_at', s.updated_at,
        'quiz_history', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'reference_id', sub.reference_id,
              'title', coalesce(nullif(sub.activity_title, ''), sub.reference_id),
              'score', coalesce(sub.score, 0),
              'total_questions', coalesce(sub.total_questions, 0),
              'xp_earned', coalesce(sub.xp_earned, 0),
              'created_at', sub.created_at
            )
            order by sub.created_at desc
          )
          from public.submissions sub
          where sub.student_id = s.id and sub.activity_type = 'quiz'
        ), '[]'::jsonb),
        'quiz_avg_pct', (
          select round(avg(
            case
              when coalesce(sub.total_questions, 0) > 0
              then (coalesce(sub.score, 0)::numeric / sub.total_questions::numeric) * 100
              else null
            end
          ), 1)
          from public.submissions sub
          where sub.student_id = s.id and sub.activity_type = 'quiz'
        ),
        'finished_quests', coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', sub.id,
              'reference_id', sub.reference_id,
              'title', coalesce(m.title, nullif(sub.activity_title, ''), sub.reference_id),
              'xp_earned', coalesce(sub.xp_earned, 0),
              'bonus_xp', coalesce(sub.bonus_xp, 0),
              'review_status', coalesce(sub.review_status, 'pending'),
              'teacher_feedback', sub.teacher_feedback,
              'created_at', sub.created_at
            )
            order by sub.created_at desc
          )
          from public.submissions sub
          left join public.modules m on m.id = sub.reference_id
          where sub.student_id = s.id and sub.activity_type = 'task'
        ), '[]'::jsonb),
        'special_tasks', case when v_has_stask_subs then coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', sts.id,
              'task_id', sts.task_id,
              'title', case when v_has_stasks then coalesce(st.title, sts.task_id) else sts.task_id end,
              'status', coalesce(sts.status, 'pending'),
              'xp_reward', coalesce(sts.xp_reward, 0),
              'created_at', sts.created_at
            )
            order by sts.created_at desc
          )
          from public.special_task_submissions sts
          left join public.special_tasks st on st.id = sts.task_id
          where sts.student_id = s.id
        ), '[]'::jsonb) else '[]'::jsonb end,
        'xp_adjustments', case when v_has_xp_adj then coalesce((
          select jsonb_agg(
            jsonb_build_object(
              'id', xa.id,
              'xp_delta', coalesce(xa.xp_delta, 0),
              'reason', coalesce(xa.reason, ''),
              'is_seen', coalesce(xa.is_seen, false),
              'created_at', xa.created_at
            )
            order by xa.created_at desc
          )
          from public.xp_adjustments xa
          where xa.student_id = s.id
        ), '[]'::jsonb) else '[]'::jsonb end
      ) as row_json
    from public.students s
    left join public.nation_states ns on ns.student_id = s.id
    where lower(trim(coalesce(s.classroom_id, 'default'))) = v_class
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
    left join public.nation_states ns on ns.student_id = s.id
    where lower(trim(coalesce(s.classroom_id, 'default'))) = v_class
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
  where lower(trim(coalesce(a.classroom_id, 'default'))) = v_class
    and (not p_active_only or a.is_active = true);
  return v_rows;
end;
$$;

create or replace function public.save_classroom_announcement(
  p_classroom_id text,
  p_announcement jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_id text := coalesce(nullif(trim(p_announcement->>'id'), ''), 'ann-' || extract(epoch from now())::bigint::text);
begin
  if to_regclass('public.teacher_announcements') is null then
    return jsonb_build_object('ok', false, 'error', 'teacher_announcements table does not exist.');
  end if;

  insert into public.teacher_announcements (
    id, classroom_id, title, message, category, action_label, action_tab, is_active, created_at
  )
  values (
    v_id,
    v_class,
    coalesce(p_announcement->>'title', ''),
    coalesce(p_announcement->>'message', ''),
    coalesce(nullif(trim(p_announcement->>'category'), ''), 'announcement'),
    coalesce(p_announcement->>'action_label', ''),
    coalesce(p_announcement->>'action_tab', ''),
    coalesce((p_announcement->>'is_active')::boolean, true),
    coalesce((p_announcement->>'created_at')::timestamptz, now())
  )
  on conflict (id) do update
    set classroom_id = excluded.classroom_id,
        title = excluded.title,
        message = excluded.message,
        category = excluded.category,
        action_label = excluded.action_label,
        action_tab = excluded.action_tab,
        is_active = excluded.is_active;

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

create or replace function public.delete_classroom_announcement(
  p_classroom_id text,
  p_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
begin
  if to_regclass('public.teacher_announcements') is null then
    return jsonb_build_object('ok', true);
  end if;

  delete from public.teacher_announcements
  where id = p_id
    and lower(trim(coalesce(classroom_id, 'default'))) = v_class;
  return jsonb_build_object('ok', true);
end;
$$;

-- 8. Grant execute permissions to anon & authenticated roles
grant execute on function public.get_classroom_student_profiles(text) to anon, authenticated;
grant execute on function public.get_classroom_nation_leaderboard(text) to anon, authenticated;
grant execute on function public.get_classroom_quest_submissions(text) to anon, authenticated;
grant execute on function public.get_classroom_special_task_subs(text) to anon, authenticated;
grant execute on function public.get_classroom_special_tasks(text) to anon, authenticated;
grant execute on function public.get_classroom_announcements(text, boolean) to anon, authenticated;
grant execute on function public.save_classroom_announcement(text, jsonb) to anon, authenticated;
grant execute on function public.delete_classroom_announcement(text, text) to anon, authenticated;

-- 9. Reset default guild names to Group 1..8 & deactivate legacy national events
do $$
begin
  if to_regclass('public.app_settings') is not null then
    insert into public.app_settings (key, value, updated_at)
    values (
      'guild_names',
      '["Group 1","Group 2","Group 3","Group 4","Group 5","Group 6","Group 7","Group 8"]'::jsonb,
      now()
    )
    on conflict (key) do update
      set value = excluded.value,
          updated_at = now();
  end if;

  if to_regclass('public.classrooms') is not null then
    update public.classrooms
    set guild_names = '["Group 1","Group 2","Group 3","Group 4","Group 5","Group 6","Group 7","Group 8"]'::jsonb;
  end if;

  if to_regclass('public.national_events') is not null then
    update public.national_events set is_active = false;
  end if;
end;
$$;
