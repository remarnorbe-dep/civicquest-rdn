-- =====================================================================
-- CivicQuest by RDN — Nation Score Leaderboard Fix (v7)
-- Safe & idempotent: uses CREATE OR REPLACE FUNCTION.
-- Fixes get_classroom_nation_leaderboard returning [] or 0 when
-- public.nation_states does not exist by falling back to the existing
-- public.get_nation_leaderboard() RPC (filtered strictly by classroom_id).
-- =====================================================================

create or replace function public.get_classroom_nation_leaderboard(p_classroom_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_class text := coalesce(nullif(lower(trim(p_classroom_id)), ''), 'default');
  v_rows jsonb := '[]'::jsonb;
  v_legacy jsonb;
begin
  -- 1. Preferred: join directly against public.nation_states if it exists
  if to_regclass('public.nation_states') is not null then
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
          'integrity', coalesce(ns.integrity, 0),
          'malasakit', coalesce(ns.malasakit, 0),
          'foresight', coalesce(ns.foresight, 0),
          'nation_score', coalesce(ns.nation_score, 0),
          'lipunan_index', coalesce(ns.lipunan_index, 0),
          'mamamayan_index', coalesce(ns.mamamayan_index, 0)
        ) as row_json
      from public.students s
      left join public.nation_states ns on ns.student_id = s.id
      where lower(trim(coalesce(s.classroom_id, 'default'))) = v_class
    ) t;
    return v_rows;
  end if;

  -- 2. Fallback: reuse existing public.get_nation_leaderboard() RPC if present
  --    and strictly filter to students belonging to v_class
  if exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'get_nation_leaderboard'
  ) then
    execute 'select to_jsonb(public.get_nation_leaderboard())' into v_legacy;

    if jsonb_typeof(v_legacy) = 'array' then
      select coalesce(jsonb_agg(row_json order by nation_score desc), '[]'::jsonb)
      into v_rows
      from (
        select
          coalesce((el->>'nation_score')::numeric, 0) as nation_score,
          jsonb_build_object(
            'id', s.id,
            'full_name', s.full_name,
            'section', s.section,
            'guild', s.guild,
            'integrity', coalesce((el->>'integrity')::numeric, 0),
            'malasakit', coalesce((el->>'malasakit')::numeric, 0),
            'foresight', coalesce((el->>'foresight')::numeric, 0),
            'nation_score', coalesce((el->>'nation_score')::numeric, 0),
            'lipunan_index', coalesce((el->>'lipunan_index')::numeric, 0),
            'mamamayan_index', coalesce((el->>'mamamayan_index')::numeric, 0)
          ) as row_json
        from public.students s
        left join jsonb_array_elements(v_legacy) el
          on coalesce(el->>'id', el->>'student_id') = s.id
        where lower(trim(coalesce(s.classroom_id, 'default'))) = v_class
      ) t;
      return v_rows;
    end if;
  end if;

  return '[]'::jsonb;
end;
$$;

grant execute on function public.get_classroom_nation_leaderboard(text) to anon, authenticated;

-- Optional diagnostic query (run separately in SQL Editor if you want to see which table stores nation scores):
-- select pg_get_functiondef(p.oid) from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname = 'get_nation_leaderboard';
