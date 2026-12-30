-- =====================================================================
-- CivicQuest by RDN — Multi-Teacher / Multi-Classroom Upgrade (v4)
-- Run once in Supabase SQL Editor. Safe to re-run (idempotent).
-- Existing data is automatically assigned to classroom_id = 'default'
-- (Class Code: RDN-DEFAULT, default Teacher PIN: 2026).
-- =====================================================================

-- 1. Classrooms registry table (1 row per teacher/class)
create table if not exists public.classrooms (
  id text primary key,
  class_code text not null unique,
  class_name text not null,
  subject text not null default 'Araling Panlipunan / Civic Education',
  teacher_name text not null default 'Teacher',
  teacher_pin text not null default '2026',
  guild_names jsonb not null default '["Bayanihan Squad","Katarungan Guild","Kalikasan Vanguard","Kabataan Pag-asa"]'::jsonb,
  quiz_timer_sec int not null default 45,
  created_at timestamptz not null default now()
);

-- Seed default classroom so all existing students & content stay intact
insert into public.classrooms (id, class_code, class_name, subject, teacher_name, teacher_pin)
values (
  'default',
  'RDN-DEFAULT',
  'CivicQuest Main Class',
  'Araling Panlipunan / Civic Education',
  'Teacher RDN',
  '2026'
)
on conflict (id) do nothing;

-- 2. Add classroom_id column to all existing tenant tables
alter table if exists public.students
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.modules
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.reviewers
  add column if not exists classroom_id text not null default 'default',
  add column if not exists cover_image text,
  add column if not exists slides jsonb default '[]'::jsonb;

alter table if exists public.weekly_quizzes
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.special_tasks
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.special_task_submissions
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.xp_adjustments
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.submissions
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.teacher_announcements
  add column if not exists classroom_id text not null default 'default';

alter table if exists public.national_events
  add column if not exists classroom_id text not null default 'default';

-- Indexes for fast per-classroom filtering
create index if not exists idx_students_classroom on public.students (classroom_id);
create index if not exists idx_modules_classroom on public.modules (classroom_id);
create index if not exists idx_reviewers_classroom on public.reviewers (classroom_id);
create index if not exists idx_quizzes_classroom on public.weekly_quizzes (classroom_id);
create index if not exists idx_special_tasks_classroom on public.special_tasks (classroom_id);
create index if not exists idx_submissions_classroom on public.submissions (classroom_id);
create index if not exists idx_announcements_classroom on public.teacher_announcements (classroom_id);

-- 3. Classroom Registration, Teacher Login & Public Lookup RPCs
create or replace function public.register_classroom(
  p_class_code text,
  p_class_name text,
  p_subject text,
  p_teacher_name text,
  p_teacher_pin text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(regexp_replace(trim(coalesce(p_class_code, '')), '[^A-Za-z0-9\-]', '', 'g'));
  v_id text := lower(v_code);
  v_row public.classrooms;
begin
  if length(v_code) < 3 then
    return jsonb_build_object('ok', false, 'error', 'Class Code must be at least 3 letters/numbers (e.g. SANTOS-SCI8).');
  end if;
  if length(trim(coalesce(p_class_name, ''))) < 2 then
    return jsonb_build_object('ok', false, 'error', 'Please enter a Class Name.');
  end if;
  if length(trim(coalesce(p_teacher_pin, ''))) < 4 then
    return jsonb_build_object('ok', false, 'error', 'Teacher PIN must be at least 4 characters.');
  end if;

  if exists (select 1 from public.classrooms where upper(class_code) = v_code or id = v_id) then
    return jsonb_build_object('ok', false, 'error', 'That Class Code is already taken. Try another code.');
  end if;

  insert into public.classrooms (id, class_code, class_name, subject, teacher_name, teacher_pin)
  values (
    v_id,
    v_code,
    trim(p_class_name),
    coalesce(nullif(trim(p_subject), ''), 'General Subjects'),
    coalesce(nullif(trim(p_teacher_name), ''), 'Teacher'),
    trim(p_teacher_pin)
  )
  returning * into v_row;

  return jsonb_build_object(
    'ok', true,
    'classroom', jsonb_build_object(
      'id', v_row.id,
      'class_code', v_row.class_code,
      'class_name', v_row.class_name,
      'subject', v_row.subject,
      'teacher_name', v_row.teacher_name,
      'guild_names', v_row.guild_names,
      'quiz_timer_sec', v_row.quiz_timer_sec
    )
  );
end;
$$;

create or replace function public.verify_teacher_login(
  p_class_code text,
  p_teacher_pin text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_class_code, '')));
  v_row public.classrooms;
begin
  select * into v_row
  from public.classrooms
  where upper(class_code) = v_code or lower(id) = lower(v_code)
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Class Code not found.');
  end if;

  if v_row.teacher_pin <> trim(coalesce(p_teacher_pin, '')) then
    return jsonb_build_object('ok', false, 'error', 'Incorrect Teacher PIN for this classroom.');
  end if;

  return jsonb_build_object(
    'ok', true,
    'classroom', jsonb_build_object(
      'id', v_row.id,
      'class_code', v_row.class_code,
      'class_name', v_row.class_name,
      'subject', v_row.subject,
      'teacher_name', v_row.teacher_name,
      'guild_names', v_row.guild_names,
      'quiz_timer_sec', v_row.quiz_timer_sec
    )
  );
end;
$$;

create or replace function public.lookup_classroom_public(p_class_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_class_code, '')));
  v_row public.classrooms;
begin
  select * into v_row
  from public.classrooms
  where upper(class_code) = v_code or lower(id) = lower(v_code)
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Class Code not found.');
  end if;

  return jsonb_build_object(
    'ok', true,
    'classroom', jsonb_build_object(
      'id', v_row.id,
      'class_code', v_row.class_code,
      'class_name', v_row.class_name,
      'subject', v_row.subject,
      'teacher_name', v_row.teacher_name,
      'guild_names', v_row.guild_names,
      'quiz_timer_sec', v_row.quiz_timer_sec
    )
  );
end;
$$;

-- 4. Classroom-scoped Student Authentication (v4)
create or replace function public.authenticate_student_v4(
  p_classroom_id text,
  p_mode text,
  p_student_code text,
  p_pin_code text,
  p_full_name text default '',
  p_section text default 'Section A',
  p_guild text default 'Bayanihan Squad'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_code text := lower(trim(coalesce(p_student_code, '')));
  v_student_id text := case when v_class = 'default' then v_code else v_class || '__' || v_code end;
  v_pin text := trim(coalesce(p_pin_code, ''));
  v_existing public.students;
  v_completed jsonb := '[]'::jsonb;
begin
  if not exists (select 1 from public.classrooms where id = v_class) then
    return jsonb_build_object('ok', false, 'error', 'Classroom not found. Please check your Class Code.');
  end if;

  if v_code = '' or length(v_pin) < 4 then
    return jsonb_build_object('ok', false, 'error', 'Enter your Student ID and a 4-digit PIN.');
  end if;

  select * into v_existing
  from public.students
  where (id = v_student_id or (classroom_id = v_class and lower(coalesce(student_code, id)) = v_code))
    and classroom_id = v_class
  limit 1;

  if p_mode = 'register' then
    if found then
      return jsonb_build_object('ok', false, 'error', 'This Student ID is already registered in this class. Please use Log In.');
    end if;

    insert into public.students (
      id, classroom_id, student_code, pin_code, full_name, section, guild,
      xp, streak, kaalaman, pagsusuri, pakikiisa, pagkilos, updated_at
    )
    values (
      v_student_id, v_class, v_code, v_pin,
      coalesce(nullif(trim(p_full_name), ''), v_code),
      coalesce(nullif(trim(p_section), ''), 'Section A'),
      coalesce(nullif(trim(p_guild), ''), 'Bayanihan Squad'),
      0, 1, 10, 10, 10, 10, now()
    )
    returning * into v_existing;

    return jsonb_build_object(
      'ok', true,
      'student', to_jsonb(v_existing) - 'pin_code',
      'completed_ids', '[]'::jsonb
    );
  end if;

  -- Login mode
  if not found then
    return jsonb_build_object('ok', false, 'error', 'Account not found in this classroom. Check your Class Code and Student ID.');
  end if;

  if coalesce(v_existing.pin_code, '') <> v_pin then
    return jsonb_build_object('ok', false, 'error', 'Incorrect 4-digit PIN.');
  end if;

  select coalesce(jsonb_agg(distinct reference_id), '[]'::jsonb)
  into v_completed
  from public.submissions
  where student_id = v_existing.id and classroom_id = v_class;

  return jsonb_build_object(
    'ok', true,
    'student', to_jsonb(v_existing) - 'pin_code',
    'completed_ids', v_completed
  );
end;
$$;

-- 5. Scoped Leaderboard, Lessons, Quests, Quizzes & Announcements RPCs
create or replace function public.get_classroom_leaderboard(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  select coalesce(jsonb_agg(to_jsonb(s) - 'pin_code' order by s.xp desc, s.full_name asc), '[]'::jsonb)
  into v_rows
  from public.students s
  where s.classroom_id = v_class;
  return v_rows;
end;
$$;

create or replace function public.get_classroom_lessons(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  select coalesce(jsonb_agg(to_jsonb(r) order by r.sort_order asc, r.id asc), '[]'::jsonb)
  into v_rows
  from public.reviewers r
  where r.classroom_id = v_class;
  return v_rows;
end;
$$;

create or replace function public.save_classroom_lesson(p_classroom_id text, p_lesson jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_raw_id text := coalesce(nullif(trim(p_lesson->>'id'), ''), 'lesson-' || extract(epoch from now())::bigint::text);
  v_id text := case
    when v_class = 'default' then v_raw_id
    when v_raw_id like v_class || '__%' then v_raw_id
    else v_class || '__' || v_raw_id
  end;
begin
  insert into public.reviewers (
    id, classroom_id, module_id, quarter, week_label, title, competency_code,
    key_terms, content, cover_image, slides, is_unlocked, sort_order
  )
  values (
    v_id, v_class,
    coalesce(p_lesson->>'module_id', 'custom'),
    coalesce((p_lesson->>'quarter')::int, 1),
    coalesce(p_lesson->>'week_label', 'Week 1'),
    coalesce(p_lesson->>'title', 'Untitled Lesson'),
    coalesce(p_lesson->>'competency_code', 'CUSTOM-LC'),
    coalesce(p_lesson->>'key_terms', ''),
    coalesce(p_lesson->>'content', ''),
    p_lesson->>'cover_image',
    coalesce(p_lesson->'slides', '[]'::jsonb),
    coalesce((p_lesson->>'is_unlocked')::boolean, true),
    coalesce((p_lesson->>'sort_order')::int, 1)
  )
  on conflict (id) do update
    set classroom_id = excluded.classroom_id,
        module_id = excluded.module_id,
        quarter = excluded.quarter,
        week_label = excluded.week_label,
        title = excluded.title,
        competency_code = excluded.competency_code,
        key_terms = excluded.key_terms,
        content = excluded.content,
        cover_image = excluded.cover_image,
        slides = excluded.slides,
        is_unlocked = excluded.is_unlocked,
        sort_order = excluded.sort_order;

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

create or replace function public.delete_classroom_lesson(p_classroom_id text, p_lesson_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
begin
  delete from public.reviewers where id = p_lesson_id and classroom_id = v_class;
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.get_classroom_modules(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb;
begin
  select coalesce(jsonb_agg(to_jsonb(m) order by m.sort_order asc, m.id asc), '[]'::jsonb)
  into v_rows
  from public.modules m
  where m.classroom_id = v_class;
  return v_rows;
end;
$$;

create or replace function public.save_classroom_module(p_classroom_id text, p_module jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_raw_id text := coalesce(nullif(trim(p_module->>'id'), ''), 'mod-' || extract(epoch from now())::bigint::text);
  v_id text := case
    when v_class = 'default' then v_raw_id
    when v_raw_id like v_class || '__%' then v_raw_id
    else v_class || '__' || v_raw_id
  end;
begin
  insert into public.modules (
    id, classroom_id, quarter, week_label, title, competency_code,
    summary, task_prompt, xp_reward, stat_focus, allow_image, is_unlocked, sort_order
  )
  values (
    v_id, v_class,
    coalesce((p_module->>'quarter')::int, 1),
    coalesce(p_module->>'week_label', 'Week 1'),
    coalesce(p_module->>'title', 'Untitled Quest'),
    coalesce(p_module->>'competency_code', 'CUSTOM'),
    coalesce(p_module->>'summary', ''),
    coalesce(p_module->>'task_prompt', ''),
    coalesce((p_module->>'xp_reward')::int, 100),
    coalesce(p_module->>'stat_focus', 'kaalaman'),
    coalesce((p_module->>'allow_image')::boolean, false),
    coalesce((p_module->>'is_unlocked')::boolean, true),
    coalesce((p_module->>'sort_order')::int, 1)
  )
  on conflict (id) do update
    set classroom_id = excluded.classroom_id,
        quarter = excluded.quarter,
        week_label = excluded.week_label,
        title = excluded.title,
        competency_code = excluded.competency_code,
        summary = excluded.summary,
        task_prompt = excluded.task_prompt,
        xp_reward = excluded.xp_reward,
        stat_focus = excluded.stat_focus,
        allow_image = excluded.allow_image,
        is_unlocked = excluded.is_unlocked,
        sort_order = excluded.sort_order;
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

create or replace function public.get_classroom_quiz(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_quiz_id text := case when v_class = 'default' then 'active-weekly-quiz' else v_class || '__active-weekly-quiz' end;
  v_row public.weekly_quizzes;
begin
  select * into v_row
  from public.weekly_quizzes
  where id = v_quiz_id and classroom_id = v_class
  limit 1;

  if not found then
    return null;
  end if;
  return to_jsonb(v_row);
end;
$$;

create or replace function public.save_classroom_quiz(p_classroom_id text, p_quiz jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_quiz_id text := case when v_class = 'default' then 'active-weekly-quiz' else v_class || '__active-weekly-quiz' end;
begin
  insert into public.weekly_quizzes (
    id, classroom_id, week_label, title, competency_code, xp_per_question, questions, updated_at
  )
  values (
    v_quiz_id, v_class,
    coalesce(p_quiz->>'week_label', 'Week 1'),
    coalesce(p_quiz->>'title', 'Weekly Quiz'),
    coalesce(p_quiz->>'competency_code', 'QUIZ'),
    greatest(1, coalesce((p_quiz->>'xp_per_question')::int, 10)),
    coalesce(p_quiz->'questions', '[]'::jsonb),
    now()
  )
  on conflict (id) do update
    set classroom_id = excluded.classroom_id,
        week_label = excluded.week_label,
        title = excluded.title,
        competency_code = excluded.competency_code,
        xp_per_question = excluded.xp_per_question,
        questions = excluded.questions,
        updated_at = now();

  return jsonb_build_object('ok', true, 'id', v_quiz_id);
end;
$$;

create or replace function public.rename_classroom_guild(
  p_classroom_id text,
  p_old_name text,
  p_new_name text,
  p_guild_names jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_updated int := 0;
begin
  update public.students
  set guild = trim(p_new_name)
  where classroom_id = v_class and guild = trim(p_old_name);
  get diagnostics v_updated = row_count;

  update public.classrooms
  set guild_names = p_guild_names
  where id = v_class;

  return jsonb_build_object('ok', true, 'updated_count', v_updated);
end;
$$;

-- Grant anon/authenticated execute permissions on new v4 RPCs
grant execute on function public.register_classroom(text, text, text, text, text) to anon, authenticated;
grant execute on function public.verify_teacher_login(text, text) to anon, authenticated;
grant execute on function public.lookup_classroom_public(text) to anon, authenticated;
grant execute on function public.authenticate_student_v4(text, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.get_classroom_leaderboard(text) to anon, authenticated;
grant execute on function public.get_classroom_lessons(text) to anon, authenticated;
grant execute on function public.save_classroom_lesson(text, jsonb) to anon, authenticated;
grant execute on function public.delete_classroom_lesson(text, text) to anon, authenticated;
grant execute on function public.get_classroom_modules(text) to anon, authenticated;
grant execute on function public.save_classroom_module(text, jsonb) to anon, authenticated;
grant execute on function public.get_classroom_quiz(text) to anon, authenticated;
grant execute on function public.save_classroom_quiz(text, jsonb) to anon, authenticated;
grant execute on function public.rename_classroom_guild(text, text, text, jsonb) to anon, authenticated;
