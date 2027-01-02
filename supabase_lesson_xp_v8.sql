-- CivicQuest by RDN: lesson XP (v8)
-- Lets the submissions table store finished lessons, so each lesson pays once
-- per student on every device. Safe to run more than once. Deletes no data.

do $$
declare
  v_type text;
  v_con record;
begin
  select format_type(a.atttypid, a.atttypmod)
  into v_type
  from pg_attribute a
  where a.attrelid = 'public.submissions'::regclass
    and a.attname = 'activity_type'
    and not a.attisdropped;

  if exists (
    select 1
    from pg_attribute a
    join pg_type t on t.oid = a.atttypid
    where a.attrelid = 'public.submissions'::regclass
      and a.attname = 'activity_type'
      and t.typtype = 'e'
  ) then
    execute format('alter type %s add value if not exists %L', v_type, 'lesson');
  else
    -- Replace any rule that only allows 'quiz' and 'task'
    for v_con in
      select c.conname
      from pg_constraint c
      where c.conrelid = 'public.submissions'::regclass
        and c.contype = 'c'
        and pg_get_constraintdef(c.oid) like '%activity_type%'
        and pg_get_constraintdef(c.oid) not like '%lesson%'
    loop
      execute format('alter table public.submissions drop constraint %I', v_con.conname);
      execute 'alter table public.submissions drop constraint if exists submissions_activity_type_check';
      execute 'alter table public.submissions add constraint submissions_activity_type_check
               check (activity_type in (''quiz'', ''task'', ''lesson''))';
    end loop;
  end if;
end $$;

-- Save records under the student's own class, and report finished lessons back.
-- Otherwise this is the same function that was already live.
CREATE OR REPLACE FUNCTION public.sync_student_progress(p_student jsonb, p_submissions jsonb DEFAULT '[]'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_student_id text := trim(coalesce(p_student->>'id', ''));
  v_item jsonb;
  v_completed_ids text[];
  v_class text := 'default';
begin
  if v_student_id = '' then
    return jsonb_build_object('ok', false, 'error', 'Missing student ID.');
  end if;

  insert into public.students (
    id, student_code, pin_code, full_name, section, guild,
    xp, streak, kaalaman, pagsusuri, pakikiisa, pagkilos, updated_at
  )
  values (
    v_student_id,
    coalesce(nullif(trim(p_student->>'student_code'), ''), v_student_id),
    '1234',
    coalesce(nullif(trim(p_student->>'full_name'), ''), v_student_id),
    coalesce(nullif(trim(p_student->>'section'), ''), '11-HUMSS'),
    coalesce(nullif(trim(p_student->>'guild'), ''), 'Bayanihan Squad'),
    greatest(0, coalesce((p_student->>'xp')::int, 0)),
    greatest(1, coalesce((p_student->>'streak')::int, 1)),
    coalesce((p_student->>'kaalaman')::int, 10),
    coalesce((p_student->>'pagsusuri')::int, 10),
    coalesce((p_student->>'pakikiisa')::int, 10),
    coalesce((p_student->>'pagkilos')::int, 10),
    now()
  )
  on conflict (id) do update set
    full_name = excluded.full_name,
    section = excluded.section,
    guild = excluded.guild,
    xp = excluded.xp,
    streak = excluded.streak,
    kaalaman = excluded.kaalaman,
    pagsusuri = excluded.pagsusuri,
    pakikiisa = excluded.pakikiisa,
    pagkilos = excluded.pagkilos,
    updated_at = now();

  -- Records belong to the student's own class, so logging in finds them again
  select coalesce(s.classroom_id, 'default') into v_class
  from public.students s where s.id = v_student_id;

  if jsonb_typeof(p_submissions) = 'array' then
    for v_item in select * from jsonb_array_elements(p_submissions)
    loop
      insert into public.submissions (
        client_sync_id,
        student_id,
        classroom_id,
        activity_type,
        reference_id,
        score,
        xp_earned,
        total_questions,
        activity_title,
        response_text,
        image_data,
        created_at
      )
      values (
        v_item->>'client_sync_id',
        v_student_id,
        v_class,
        coalesce(v_item->>'activity_type', 'task'),
        coalesce(v_item->>'reference_id', ''),
        coalesce((v_item->>'score')::int, 0),
        coalesce((v_item->>'xp_earned')::int, 0),
        nullif((v_item->>'total_questions')::int, 0),
        nullif(trim(coalesce(v_item->>'activity_title', '')), ''),
        nullif(v_item->>'response_text', ''),
        nullif(v_item->>'image_data', ''),
        coalesce((v_item->>'created_at')::timestamptz, now())
      )
      on conflict (client_sync_id) do update set
        classroom_id = excluded.classroom_id,
        score = excluded.score,
        xp_earned = excluded.xp_earned,
        total_questions = coalesce(excluded.total_questions, submissions.total_questions),
        activity_title = coalesce(excluded.activity_title, submissions.activity_title),
        response_text = excluded.response_text,
        image_data = excluded.image_data;
    end loop;
  end if;

  select coalesce(array_agg(distinct reference_id), '{}')
  into v_completed_ids
  from public.submissions
  where student_id = v_student_id and activity_type in ('task', 'quiz', 'lesson');

  return jsonb_build_object(
    'ok', true,
    'completed_ids', to_jsonb(v_completed_ids),
    'quiz_history', public.get_student_quiz_history(v_student_id),
    'leaderboard', public.get_leaderboard()
  );
exception when others then
  return jsonb_build_object('ok', false, 'error', sqlerrm);
end;
$function$;
