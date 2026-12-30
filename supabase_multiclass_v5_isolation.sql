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
  v_has_subs boolean := to_regclass('public.submissions') is not null;
  v_has_mods boolean := to_regclass('public.modules') is not null;
  v_has_stask_subs boolean := to_regclass('public.special_task_submissions') is not null;
  v_has_stasks boolean := to_regclass('public.special_tasks') is not null;
  v_has_xp_adj boolean := to_regclass('public.xp_adjustments') is not null;
  v_s record;
  v_integrity numeric := 0;
  v_malasakit numeric := 0;
  v_foresight numeric := 0;
  v_lipunan numeric := 0;
  v_mamamayan numeric := 0;
  v_nation numeric := 0;
  v_quiz_history jsonb := '[]'::jsonb;
  v_quiz_avg numeric := null;
  v_finished_quests jsonb := '[]'::jsonb;
  v_special_tasks jsonb := '[]'::jsonb;
  v_xp_adjustments jsonb := '[]'::jsonb;
  v_rows jsonb := '[]'::jsonb;
begin
  for v_s in
    select *
    from public.students s
    where lower(trim(coalesce(s.classroom_id, 'default'))) = v_class
    order by s.full_name asc
  loop
    v_integrity := 0;
    v_malasakit := 0;
    v_foresight := 0;
    v_lipunan := 0;
    v_mamamayan := 0;
    v_nation := 0;
    v_quiz_history := '[]'::jsonb;
    v_quiz_avg := null;
    v_finished_quests := '[]'::jsonb;
    v_special_tasks := '[]'::jsonb;
    v_xp_adjustments := '[]'::jsonb;

    if v_has_nation then
      execute $q$
        select
          coalesce(integrity, 0),
          coalesce(malasakit, 0),
          coalesce(foresight, 0),
          coalesce(lipunan_index, 0),
          coalesce(mamamayan_index, 0),
          coalesce(nation_score, 0)
        from public.nation_states
        where student_id = $1
        limit 1
      $q$
      into v_integrity, v_malasakit, v_foresight, v_lipunan, v_mamamayan, v_nation
      using v_s.id;
    end if;

    if v_has_subs then
      select coalesce(jsonb_agg(
        jsonb_build_object(
          'reference_id', sub.reference_id,
          'title', coalesce(nullif(sub.activity_title, ''), sub.reference_id),
          'score', coalesce(sub.score, 0),
          'total_questions', coalesce(sub.total_questions, 0),
          'xp_earned', coalesce(sub.xp_earned, 0),
          'created_at', sub.created_at
        )
        order by sub.created_at desc
      ), '[]'::jsonb)
      into v_quiz_history
      from public.submissions sub
      where sub.student_id = v_s.id and sub.activity_type = 'quiz';

      select round(avg(
        case
          when coalesce(sub.total_questions, 0) > 0
          then (coalesce(sub.score, 0)::numeric / sub.total_questions::numeric) * 100
          else null
        end
      ), 1)
      into v_quiz_avg
      from public.submissions sub
      where sub.student_id = v_s.id and sub.activity_type = 'quiz';

      if v_has_mods then
        select coalesce(jsonb_agg(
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
        ), '[]'::jsonb)
        into v_finished_quests
        from public.submissions sub
        left join public.modules m on m.id = sub.reference_id
        where sub.student_id = v_s.id and sub.activity_type = 'task';
      end if;
    end if;

    if v_has_stask_subs and v_has_stasks then
      execute $q$
        select coalesce(jsonb_agg(
          jsonb_build_object(
            'id', sts.id,
            'task_id', sts.task_id,
            'title', coalesce(st.title, sts.task_id),
            'status', coalesce(sts.status, 'pending'),
            'xp_reward', coalesce(sts.xp_reward, 0),
            'created_at', sts.created_at
          )
          order by sts.created_at desc
        ), '[]'::jsonb)
        from public.special_task_submissions sts
        left join public.special_tasks st on st.id = sts.task_id
        where sts.student_id = $1
      $q$
      into v_special_tasks
      using v_s.id;
    elsif v_has_stask_subs then
      execute $q$
        select coalesce(jsonb_agg(
          jsonb_build_object(
            'id', sts.id,
            'task_id', sts.task_id,
            'title', sts.task_id,
            'status', coalesce(sts.status, 'pending'),
            'xp_reward', coalesce(sts.xp_reward, 0),
            'created_at', sts.created_at
          )
          order by sts.created_at desc
        ), '[]'::jsonb)
        from public.special_task_submissions sts
        where sts.student_id = $1
      $q$
      into v_special_tasks
      using v_s.id;
    end if;

    if v_has_xp_adj then
      execute $q$
        select coalesce(jsonb_agg(
          jsonb_build_object(
            'id', xa.id,
            'xp_delta', coalesce(xa.xp_delta, 0),
            'reason', coalesce(xa.reason, ''),
            'is_seen', coalesce(xa.is_seen, false),
            'created_at', xa.created_at
          )
          order by xa.created_at desc
        ), '[]'::jsonb)
        from public.xp_adjustments xa
        where xa.student_id = $1
      $q$
      into v_xp_adjustments
      using v_s.id;
    end if;

    v_rows := v_rows || jsonb_build_array(
      jsonb_build_object(
        'id', v_s.id,
        'student_code', coalesce(v_s.student_code, v_s.id),
        'full_name', v_s.full_name,
        'pin_code', coalesce(v_s.pin_code, ''),
        'section', coalesce(v_s.section, ''),
        'guild', coalesce(v_s.guild, 'Independent'),
        'xp', coalesce(v_s.xp, 0),
        'streak', coalesce(v_s.streak, 0),
        'integrity', coalesce(v_integrity, 0),
        'malasakit', coalesce(v_malasakit, 0),
        'foresight', coalesce(v_foresight, 0),
        'lipunan_index', coalesce(v_lipunan, 0),
        'mamamayan_index', coalesce(v_mamamayan, 0),
        'nation_score', coalesce(v_nation, 0),
        'updated_at', v_s.updated_at,
        'quiz_history', coalesce(v_quiz_history, '[]'::jsonb),
        'quiz_avg_pct', v_quiz_avg,
        'finished_quests', coalesce(v_finished_quests, '[]'::jsonb),
        'special_tasks', coalesce(v_special_tasks, '[]'::jsonb),
        'xp_adjustments', coalesce(v_xp_adjustments, '[]'::jsonb)
      )
    );
  end loop;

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
