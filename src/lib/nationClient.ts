import type {
  AiCivicEvaluation,
  ImpactSummary,
  NationLeaderboardRow,
  NationState,
  NationalEvent,
  PendingAiEvaluation
} from '../types';
import {
  applyEvaluation,
  applyQuizNationBoost,
  applyWeeklyTick,
  buildAiSnapshot,
  createInitialNationState
} from './nationEngine';
import { isCloudConfigured, supabase } from './supabase';

const NKEYS = {
  STATE: 'cq_rdn_nation_state_v2',
  PENDING_AI: 'cq_rdn_pending_ai_v1',
  EVENTS: 'cq_rdn_national_events_v1',
  LEADERBOARD: 'cq_rdn_nation_leaderboard_v1'
};

export function getLocalNationState(studentId: string): NationState {
  try {
    const raw = localStorage.getItem(NKEYS.STATE);
    if (raw) {
      const parsed = JSON.parse(raw) as NationState;
      if (parsed && parsed.student_id === studentId && Array.isArray(parsed.citizens)) {
        const ticked = applyWeeklyTick(parsed);
        if (ticked !== parsed) saveLocalNationState(ticked);
        return ticked;
      }
    }
  } catch {
    // Re-seed safely if cache is corrupted
  }
  const fresh = createInitialNationState(studentId);
  saveLocalNationState(fresh);
  return fresh;
}

export function saveLocalNationState(state: NationState): void {
  localStorage.setItem(NKEYS.STATE, JSON.stringify(state));
}

export function getLocalNationalEvents(): NationalEvent[] {
  try {
    localStorage.removeItem(NKEYS.EVENTS);
  } catch {
    // ignore
  }
  return [];
}

export function saveLocalNationalEvents(events: NationalEvent[]): void {
  localStorage.setItem(NKEYS.EVENTS, JSON.stringify(events));
}

export function getLocalNationLeaderboard(): NationLeaderboardRow[] {
  try {
    const raw = localStorage.getItem(NKEYS.LEADERBOARD);
    if (raw) {
      const parsed = JSON.parse(raw) as NationLeaderboardRow[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveLocalNationLeaderboard(rows: NationLeaderboardRow[]): void {
  localStorage.setItem(NKEYS.LEADERBOARD, JSON.stringify(rows));
}

export function getPendingAiQueue(): PendingAiEvaluation[] {
  try {
    const raw = localStorage.getItem(NKEYS.PENDING_AI);
    if (raw) {
      const parsed = JSON.parse(raw) as PendingAiEvaluation[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

function savePendingAiQueue(queue: PendingAiEvaluation[]): void {
  localStorage.setItem(NKEYS.PENDING_AI, JSON.stringify(queue));
}

async function pushNationStateToCloud(state: NationState): Promise<void> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return;
  await supabase.rpc('save_nation_state', {
    p_student_id: state.student_id,
    p_integrity: Math.round(state.stats.integrity),
    p_malasakit: Math.round(state.stats.malasakit),
    p_foresight: Math.round(state.stats.foresight),
    p_lipunan_index: state.lipunan_index,
    p_mamamayan_index: state.mamamayan_index,
    p_nation_score: state.nation_score,
    p_nation_state: state
  });
}

async function pushEvalLogToCloud(
  studentId: string,
  sourceType: string,
  refId: string,
  evaluation: AiCivicEvaluation
): Promise<void> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return;
  await supabase.rpc('save_civic_eval_log', {
    p_log: {
      id: `ev-${studentId}-${refId}`,
      student_id: studentId,
      source_type: sourceType,
      reference_id: refId,
      suggested_bonus_xp: evaluation.evaluation.suggested_bonus_xp,
      mentor_feedback: evaluation.evaluation.mentor_feedback,
      stat_deltas: evaluation.evaluation.player_stat_deltas,
      lipunan_deltas: evaluation.lipunan_deltas,
      citizen_reactions: evaluation.citizen_reactions
    }
  });
}

export async function recordQuizNationBoost(
  studentId: string,
  correctCount: number,
  totalCount: number,
  quizRefId: string,
  quizTitle: string
): Promise<NationState> {
  const current = getLocalNationState(studentId);
  const next = applyQuizNationBoost(current, correctCount, totalCount, quizRefId, quizTitle);
  saveLocalNationState(next);
  await pushNationStateToCloud(next);
  return next;
}

export async function submitCivicActionForNation(
  studentId: string,
  input: {
    source_type: 'task' | 'special_task';
    reference_id: string;
    title: string;
    prompt: string;
    student_response: string;
  }
): Promise<{
  status: 'evaluated' | 'queued' | 'skipped';
  state: NationState;
  evaluation?: AiCivicEvaluation;
  impact?: ImpactSummary;
  message: string;
}> {
  const current = getLocalNationState(studentId);
  if (current.evaluated_ids.includes(input.reference_id)) {
    return { status: 'skipped', state: current, message: 'Already evaluated for Nation impact.' };
  }

  const queueItem: PendingAiEvaluation = {
    id: `pq-${input.reference_id}`,
    source_type: input.source_type,
    reference_id: input.reference_id,
    title: input.title,
    prompt: input.prompt,
    student_response: input.student_response,
    created_at: new Date().toISOString()
  };

  const queue = getPendingAiQueue();
  if (!queue.some((q) => q.reference_id === input.reference_id)) {
    savePendingAiQueue([...queue, queueItem]);
  }

  if (!navigator.onLine) {
    return {
      status: 'queued',
      state: current,
      message: 'Offline — queued for Gemini AI Nation evaluation once reconnected.'
    };
  }

  try {
    const res = await fetch('/api/evaluate-civic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sourceType: input.source_type,
        title: input.title,
        prompt: input.prompt,
        studentResponse: input.student_response,
        snapshot: buildAiSnapshot(current)
      })
    });

    if (!res.ok) {
      return {
        status: 'queued',
        state: current,
        message: 'AI queue saved — will evaluate automatically on next sync.'
      };
    }

    const data = (await res.json()) as { ok?: boolean; evaluation?: AiCivicEvaluation };
    if (!data.ok || !data.evaluation) {
      return {
        status: 'queued',
        state: current,
        message: 'AI response pending — kept safely in queue.'
      };
    }

    const sourceLabel =
      input.source_type === 'special_task' ? 'Special Task' : 'Story Quest';

    const next = applyEvaluation(
      current,
      data.evaluation,
      input.reference_id,
      input.title,
      sourceLabel,
      true
    );
    saveLocalNationState(next);
    savePendingAiQueue(getPendingAiQueue().filter((q) => q.reference_id !== input.reference_id));
    await pushNationStateToCloud(next);
    await pushEvalLogToCloud(studentId, input.source_type, input.reference_id, data.evaluation);

    return {
      status: 'evaluated',
      state: next,
      evaluation: data.evaluation,
      impact: next.last_impact_summary || undefined,
      message: data.evaluation.evaluation.mentor_feedback
    };
  } catch {
    return {
      status: 'queued',
      state: current,
      message: 'Saved offline — AI will evaluate your Nation impact once connected.'
    };
  }
}

export async function flushPendingAiQueue(
  studentId: string
): Promise<{ state: NationState; latestImpact: ImpactSummary | null }> {
  let state = getLocalNationState(studentId);
  let latestImpact: ImpactSummary | null = null;
  if (!navigator.onLine) return { state, latestImpact };

  const queue = getPendingAiQueue();
  if (queue.length === 0) return { state, latestImpact };

  const remaining: PendingAiEvaluation[] = [];

  for (const item of queue) {
    if (state.evaluated_ids.includes(item.reference_id)) continue;
    // Brief jitter avoids classroom HTTP 429 bursts
    await new Promise((r) => setTimeout(r, 200 + Math.floor(Math.random() * 450)));

    try {
      const res = await fetch('/api/evaluate-civic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceType: item.source_type,
          title: item.title,
          prompt: item.prompt,
          studentResponse: item.student_response,
          snapshot: buildAiSnapshot(state)
        })
      });

      if (!res.ok) {
        remaining.push(item);
        continue;
      }

      const data = (await res.json()) as { ok?: boolean; evaluation?: AiCivicEvaluation };
      if (!data.ok || !data.evaluation) {
        remaining.push(item);
        continue;
      }

      const sourceLabel =
        item.source_type === 'special_task' ? 'Special Task' : 'Story Quest';
      state = applyEvaluation(
        state,
        data.evaluation,
        item.reference_id,
        item.title,
        sourceLabel,
        true
      );
      latestImpact = state.last_impact_summary || null;
      saveLocalNationState(state);
      await pushEvalLogToCloud(studentId, item.source_type, item.reference_id, data.evaluation);
    } catch {
      remaining.push(item);
    }
  }

  savePendingAiQueue(remaining);
  return { state, latestImpact };
}

export async function fetchClassroomNationLeaderboard(
  classroomId?: string
): Promise<NationLeaderboardRow[] | null> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return null;

  let activeClassroomId = (classroomId || '').trim().toLowerCase();
  if (!activeClassroomId) {
    activeClassroomId = 'default';
    try {
      const rawCls = localStorage.getItem('cq_rdn_classroom_v1');
      if (rawCls) {
        const parsedCls = JSON.parse(rawCls) as { id?: string };
        if (parsedCls?.id) activeClassroomId = parsedCls.id.trim().toLowerCase();
      }
    } catch {
      activeClassroomId = 'default';
    }
  }

  // Helper to check if any row actually has a non-zero nation score
  const hasRealScores = (rows: Array<{ nation_score?: number }>): boolean =>
    rows.some((r) => Number(r.nation_score || 0) > 0);

  // 1. Primary: classroom-scoped Nation leaderboard RPC
  const scopedNationRes = await supabase.rpc('get_classroom_nation_leaderboard', {
    p_classroom_id: activeClassroomId
  });
  const scopedRows: NationLeaderboardRow[] =
    !scopedNationRes.error && Array.isArray(scopedNationRes.data)
      ? (scopedNationRes.data as NationLeaderboardRow[]).map((r) => ({
          ...r,
          nation_score: Number(r.nation_score || 0),
          lipunan_index: Number(r.lipunan_index || 0),
          mamamayan_index: Number(r.mamamayan_index || 0)
        }))
      : [];

  if (scopedRows.length > 0 && hasRealScores(scopedRows)) {
    scopedRows.sort((a, b) => b.nation_score - a.nation_score);
    return scopedRows;
  }

  // 2. Fetch classroom-scoped student profiles to preserve strict classroom isolation
  const profRes = await supabase.rpc('get_classroom_student_profiles', {
    p_classroom_id: activeClassroomId
  });
  const profileRows: NationLeaderboardRow[] =
    !profRes.error && Array.isArray(profRes.data)
      ? (profRes.data as Array<Record<string, unknown>>).map((r) => ({
          id: String(r.id || ''),
          full_name: String(r.full_name || 'Student'),
          section: String(r.section || ''),
          guild: String(r.guild || 'Independent'),
          xp: Number(r.xp || 0),
          integrity: Number(r.integrity || 0),
          malasakit: Number(r.malasakit || 0),
          foresight: Number(r.foresight || 0),
          nation_score: Number(r.nation_score || 0),
          lipunan_index: Number(r.lipunan_index || 0),
          mamamayan_index: Number(r.mamamayan_index || 0)
        }))
      : [];

  if (profileRows.length > 0 && hasRealScores(profileRows)) {
    profileRows.sort((a, b) => b.nation_score - a.nation_score);
    return profileRows;
  }

  // 3. Fallback: legacy get_nation_leaderboard RPC (reads the actual Supabase nation table)
  //    Filter/merge by classroom roster so newly created classes never leak students from other classes.
  const { data: legacyLeaders, error: legacyErr } = await supabase.rpc('get_nation_leaderboard');
  if (!legacyErr && Array.isArray(legacyLeaders) && legacyLeaders.length > 0) {
    const legacyMap = new Map<string, NationLeaderboardRow>();
    for (const r of legacyLeaders as Array<Record<string, unknown>>) {
      const id = String(r.id || r.student_id || '').trim();
      if (!id) continue;
      legacyMap.set(id, {
        id,
        full_name: String(r.full_name || 'Student'),
        section: String(r.section || ''),
        guild: String(r.guild || 'Independent'),
        xp: Number(r.xp || 0),
        integrity: Number(r.integrity || 0),
        malasakit: Number(r.malasakit || 0),
        foresight: Number(r.foresight || 0),
        nation_score: Number(r.nation_score || 0),
        lipunan_index: Number(r.lipunan_index || 0),
        mamamayan_index: Number(r.mamamayan_index || 0)
      });
    }

    if (profileRows.length > 0) {
      const merged = profileRows.map((p) => {
        const legacy = legacyMap.get(p.id);
        if (!legacy) return p;
        return {
          ...p,
          integrity: legacy.integrity || p.integrity,
          malasakit: legacy.malasakit || p.malasakit,
          foresight: legacy.foresight || p.foresight,
          nation_score: legacy.nation_score || p.nation_score,
          lipunan_index: legacy.lipunan_index || p.lipunan_index,
          mamamayan_index: legacy.mamamayan_index || p.mamamayan_index
        };
      });
      merged.sort((a, b) => b.nation_score - a.nation_score);
      return merged;
    }

    if (activeClassroomId === 'default') {
      const rows = Array.from(legacyMap.values());
      rows.sort((a, b) => b.nation_score - a.nation_score);
      return rows;
    }
  }

  if (scopedRows.length > 0) {
    scopedRows.sort((a, b) => b.nation_score - a.nation_score);
    return scopedRows;
  }

  if (profileRows.length > 0) {
    profileRows.sort((a, b) => b.nation_score - a.nation_score);
    return profileRows;
  }

  // If the primary RPC succeeded with an empty array, return []
  if (!scopedNationRes.error && Array.isArray(scopedNationRes.data)) {
    return [];
  }

  return null;
}

export async function syncNationWithCloud(studentId: string): Promise<{
  state: NationState;
  events: NationalEvent[];
  leaderboard: NationLeaderboardRow[];
  latestImpact: ImpactSummary | null;
}> {
  let state = getLocalNationState(studentId);
  let events = getLocalNationalEvents();
  let leaderboard = getLocalNationLeaderboard();
  let latestImpact: ImpactSummary | null = null;

  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { state, events, leaderboard, latestImpact };
  }

  // 1. Pull remote Nation state if newer (cross-device continuity)
  const { data: remoteRow } = await supabase.rpc('get_student_nation_state', {
    p_student_id: studentId
  });
  const remoteState = (remoteRow as { nation_state?: NationState } | null)?.nation_state;
  if (remoteState && Array.isArray(remoteState.citizens)) {
    const remoteTime = new Date(remoteState.last_updated_at || 0).getTime();
    const localTime = new Date(state.last_updated_at || 0).getTime();
    if (
      remoteTime > localTime ||
      (remoteState.evaluated_ids?.length || 0) > (state.evaluated_ids?.length || 0)
    ) {
      state = applyWeeklyTick(remoteState);
      saveLocalNationState(state);
    }
  }

  // 2. National events feature removed — clear stale cache & keep nation state unaffected
  try {
    localStorage.removeItem(NKEYS.EVENTS);
  } catch {
    // ignore
  }
  events = [];

  // 3. Flush queued AI evaluations sequentially
  const flushed = await flushPendingAiQueue(studentId);
  state = flushed.state;
  latestImpact = flushed.latestImpact;

  // 4. Push latest Nation state to Supabase
  await pushNationStateToCloud(state);

  // 5. Pull classroom-scoped Nation Score leaderboard
  let activeClassroomId = 'default';
  try {
    const rawCls = localStorage.getItem('cq_rdn_classroom_v1');
    if (rawCls) {
      const parsedCls = JSON.parse(rawCls) as { id?: string };
      if (parsedCls?.id) activeClassroomId = parsedCls.id;
    }
  } catch {
    activeClassroomId = 'default';
  }
  const fetchedLeaders = await fetchClassroomNationLeaderboard(activeClassroomId);
  if (fetchedLeaders !== null) {
    leaderboard = fetchedLeaders;
    saveLocalNationLeaderboard(leaderboard);
  }

  return { state, events, leaderboard, latestImpact };
}