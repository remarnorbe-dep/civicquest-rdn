-- =====================================================================
-- CivicQuest by RDN — Lessons Slides, Images & Unlimited Lessons Migration
-- Run once in Supabase SQL Editor.
-- =====================================================================

-- 1. Add slides (jsonb) and cover_image (text) columns to lessons/reviewers table
alter table if exists public.reviewers
  add column if not exists cover_image text,
  add column if not exists slides jsonb default '[]'::jsonb;

-- 2. Upgrade save_lesson RPC to persist slides and cover_image
create or replace function public.save_lesson(p_lesson jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.reviewers (
    id, module_id, quarter, week_label, title, competency_code,
    key_terms, content, cover_image, slides, is_unlocked, sort_order
  )
  values (
    coalesce(nullif(trim(p_lesson->>'id'), ''), 'lesson-' || extract(epoch from now())::bigint::text),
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
    set module_id = excluded.module_id,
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

  return jsonb_build_object('ok', true);
end;
$$;

-- 3. Add delete_lesson RPC so teachers can remove lessons
create or replace function public.delete_lesson(p_lesson_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.reviewers where id = p_lesson_id;
  return jsonb_build_object('ok', true);
end;
$$;

grant execute on function public.save_lesson(jsonb) to anon, authenticated;
grant execute on function public.delete_lesson(text) to anon, authenticated;
