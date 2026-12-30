-- =====================================================================
-- CivicQuest by RDN — 7-Day Free Trial & ₱199/Term Access Code Billing (v6)
-- Run once in Supabase SQL Editor AFTER supabase_multiclass_v4.sql.
-- Safe & idempotent: uses CREATE OR REPLACE FUNCTION + IF NOT EXISTS.
--
-- Pricing Model:
--   - Every new class code gets a 7-day free trial automatically.
--   - ₱199 per class code unlocks 1 whole term (default: 120 days).
--   - If not paid after 7 days, the class code is locked (data stays safe).
--   - 'default' (RDN-DEFAULT) is marked is_lifetime_free = true.
-- =====================================================================

-- 1. Billing columns on public.classrooms
alter table if exists public.classrooms
  add column if not exists trial_ends_at timestamptz not null default (now() + interval '7 days'),
  add column if not exists paid_until timestamptz,
  add column if not exists is_lifetime_free boolean not null default false,
  add column if not exists term_label text not null default 'Term 1';

-- Keep owner/default classroom permanently unlocked
update public.classrooms
set is_lifetime_free = true
where id = 'default';

-- 2. One-time Access Codes table (RLS enabled so anon cannot browse unused codes)
create table if not exists public.access_codes (
  code text primary key,
  duration_days int not null default 120,
  term_label text not null default 'Term 1',
  notes text default '',
  redeemed_by_classroom_id text,
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.access_codes enable row level security;

-- 3. Helper function to build classroom JSON with live lock status
create or replace function public.classroom_to_public_json(v_row public.classrooms)
returns jsonb
language plpgsql
stable
as $$
declare
  v_expires timestamptz;
  v_locked boolean;
  v_status text;
begin
  if coalesce(v_row.is_lifetime_free, false) then
    v_expires := null;
    v_locked := false;
    v_status := 'lifetime';
  elsif v_row.paid_until is not null and v_row.paid_until > now() then
    v_expires := v_row.paid_until;
    v_locked := false;
    v_status := 'active';
  elsif v_row.trial_ends_at is not null and v_row.trial_ends_at > now() then
    v_expires := v_row.trial_ends_at;
    v_locked := false;
    v_status := 'trial';
  else
    v_expires := coalesce(v_row.paid_until, v_row.trial_ends_at);
    v_locked := true;
    v_status := 'locked';
  end if;

  return jsonb_build_object(
    'id', v_row.id,
    'class_code', v_row.class_code,
    'class_name', v_row.class_name,
    'subject', v_row.subject,
    'teacher_name', v_row.teacher_name,
    'guild_names', v_row.guild_names,
    'quiz_timer_sec', v_row.quiz_timer_sec,
    'trial_ends_at', v_row.trial_ends_at,
    'paid_until', v_row.paid_until,
    'is_lifetime_free', coalesce(v_row.is_lifetime_free, false),
    'term_label', coalesce(v_row.term_label, 'Term 1'),
    'access_status', v_status,
    'access_expires_at', v_expires,
    'is_locked', v_locked
  );
end;
$$;

-- 4. Update register_classroom to set 7-day trial & return billing status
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

  insert into public.classrooms (
    id, class_code, class_name, subject, teacher_name, teacher_pin,
    trial_ends_at, is_lifetime_free, term_label
  )
  values (
    v_id,
    v_code,
    trim(p_class_name),
    coalesce(nullif(trim(p_subject), ''), 'General Subjects'),
    coalesce(nullif(trim(p_teacher_name), ''), 'Teacher'),
    trim(p_teacher_pin),
    now() + interval '7 days',
    false,
    'Trial'
  )
  returning * into v_row;

  return jsonb_build_object(
    'ok', true,
    'classroom', public.classroom_to_public_json(v_row)
  );
end;
$$;

-- 5. Update verify_teacher_login to return live billing status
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
    'classroom', public.classroom_to_public_json(v_row)
  );
end;
$$;

-- 6. Update lookup_classroom_public to return live billing status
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
    'classroom', public.classroom_to_public_json(v_row)
  );
end;
$$;

-- 7. Get live access status by classroom_id (called on sync / Retry)
create or replace function public.get_classroom_access_status(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_row public.classrooms;
begin
  select * into v_row
  from public.classrooms
  where lower(id) = v_class or upper(class_code) = upper(v_class)
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Classroom not found.');
  end if;

  return jsonb_build_object(
    'ok', true,
    'classroom', public.classroom_to_public_json(v_row)
  );
end;
$$;

-- 8. Redeem a one-time ₱199/term access code
create or replace function public.redeem_access_code(
  p_classroom_id text,
  p_code text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), '');
  v_code text := upper(trim(coalesce(p_code, '')));
  v_cls public.classrooms;
  v_ac public.access_codes;
  v_base timestamptz;
  v_new_paid_until timestamptz;
begin
  if v_class = '' then
    return jsonb_build_object('ok', false, 'error', 'Classroom ID is missing.');
  end if;
  if v_code = '' then
    return jsonb_build_object('ok', false, 'error', 'Please enter an unlock code.');
  end if;

  select * into v_cls
  from public.classrooms
  where lower(id) = v_class
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Classroom not found.');
  end if;

  select * into v_ac
  from public.access_codes
  where upper(code) = v_code
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Invalid unlock code. Double-check for typos.');
  end if;

  if v_ac.redeemed_at is not null then
    return jsonb_build_object('ok', false, 'error', 'This unlock code has already been used.');
  end if;

  -- Extend from current paid_until if still active, otherwise from now()
  v_base := greatest(coalesce(v_cls.paid_until, now()), now());
  v_new_paid_until := v_base + make_interval(days => greatest(1, coalesce(v_ac.duration_days, 120)));

  update public.access_codes
  set redeemed_by_classroom_id = v_cls.id,
      redeemed_at = now()
  where code = v_ac.code;

  update public.classrooms
  set paid_until = v_new_paid_until,
      term_label = coalesce(nullif(trim(v_ac.term_label), ''), v_cls.term_label)
  where id = v_cls.id
  returning * into v_cls;

  return jsonb_build_object(
    'ok', true,
    'message', format('Activated! Term access is active until %s.', to_char(v_new_paid_until, 'Mon DD, YYYY')),
    'classroom', public.classroom_to_public_json(v_cls)
  );
end;
$$;

-- 9. Enforce lock inside authenticate_student_v4
create or replace function public.authenticate_student_v4(
  p_classroom_id text,
  p_mode text,
  p_student_code text,
  p_pin_code text,
  p_full_name text default '',
  p_section text default 'Section A',
  p_guild text default 'Group 1'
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
  v_cls public.classrooms;
  v_existing public.students;
  v_completed jsonb := '[]'::jsonb;
begin
  select * into v_cls from public.classrooms where id = v_class limit 1;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'Classroom not found. Please check your Class Code.');
  end if;

  if not coalesce(v_cls.is_lifetime_free, false)
     and now() > coalesce(v_cls.paid_until, v_cls.trial_ends_at, now() - interval '1 second') then
    return jsonb_build_object(
      'ok', false,
      'error', 'This class code is currently paused. Please ask your teacher to activate term access.'
    );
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
      coalesce(nullif(trim(p_guild), ''), 'Group 1'),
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

-- 10. Permissions
grant execute on function public.classroom_to_public_json(public.classrooms) to anon, authenticated;
grant execute on function public.register_classroom(text, text, text, text, text) to anon, authenticated;
grant execute on function public.verify_teacher_login(text, text) to anon, authenticated;
grant execute on function public.lookup_classroom_public(text) to anon, authenticated;
grant execute on function public.get_classroom_access_status(text) to anon, authenticated;
grant execute on function public.redeem_access_code(text, text) to anon, authenticated;
grant execute on function public.authenticate_student_v4(text, text, text, text, text, text, text) to anon, authenticated;

-- =====================================================================
-- HOW TO GENERATE ₱199/TERM UNLOCK CODES (run manually whenever needed):
--
-- insert into public.access_codes (code, duration_days, term_label, notes)
-- values
--   ('CQ-' || upper(substr(md5(random()::text), 1, 4)) || '-' || upper(substr(md5(random()::text), 1, 4)), 120, 'Term 1', 'GCash batch 1');
--
-- Or check unused codes:
-- select code, duration_days, term_label, redeemed_by_classroom_id, redeemed_at
-- from public.access_codes order by created_at desc;
-- =====================================================================
