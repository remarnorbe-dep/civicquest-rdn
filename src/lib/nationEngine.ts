import {
  INITIAL_LIPUNAN,
  LIPUNAN_KEYS,
  LIPUNAN_META,
  generateSeedCitizens
} from '../data/nationSeed';
import type {
  AiCivicEvaluation,
  CitizenProfile,
  DynamicAttrKey,
  LeadershipStats,
  LipunanKey,
  LipunanMetrics,
  NationState,
  NationZone,
  NationalEvent
} from '../types';

export const DYNAMIC_ATTR_KEYS: DynamicAttrKey[] = [
  'health',
  'intelligence',
  'finances',
  'security',
  'happiness',
  'affinity',
  'trust',
  'patronage',
  'bayanihan',
  'discernment',
  'scrutiny',
  'participation'
];

export const ALL_ZONES: NationZone[] = [
  'Metro Core',
  'Trade Hub',
  'Agricultural',
  'Coastal',
  'Upland'
];

const clamp = (n: number, min = 0, max = 100): number =>
  Math.max(min, Math.min(max, n));

const round1 = (n: number): number => Math.round(n * 10) / 10;

export function getStatMultiplier(val: number): 1.5 | 1.0 | 0.5 {
  if (val >= 70) return 1.5;
  if (val >= 40) return 1.0;
  return 0.5;
}

export function getMultiplierLabel(val: number): string {
  const m = getStatMultiplier(val);
  return `${m.toFixed(1)}x`;
}

export function getCurrentIsoWeekKey(date = new Date()): string {
  const tmp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((tmp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function attrMultiplier(attr: DynamicAttrKey, stats: LeadershipStats): number {
  if (attr === 'trust' || attr === 'discernment' || attr === 'scrutiny') {
    return getStatMultiplier(stats.integrity);
  }
  if (attr === 'health' || attr === 'happiness' || attr === 'affinity' || attr === 'bayanihan') {
    return getStatMultiplier(stats.malasakit);
  }
  if (attr === 'intelligence' || attr === 'finances' || attr === 'security' || attr === 'participation') {
    return getStatMultiplier(stats.foresight);
  }
  // Reducing patronage is amplified by the stronger of Integrity or Foresight
  return Math.max(getStatMultiplier(stats.integrity), getStatMultiplier(stats.foresight));
}

export function lipunanMultiplier(key: LipunanKey, stats: LeadershipStats): number {
  const meta = LIPUNAN_META.find((m) => m.key === key);
  if (!meta) return 1.0;
  return getStatMultiplier(stats[meta.pillarStat]);
}

export function computeCitizenScore(c: CitizenProfile): number {
  const sum =
    c.health +
    c.intelligence +
    c.finances +
    c.security +
    c.happiness +
    c.affinity +
    c.trust +
    (100 - c.patronage) +
    c.bayanihan +
    c.discernment +
    c.scrutiny +
    c.participation;
  return round1(sum / 12);
}

export function computeNationIndices(
  lipunan: LipunanMetrics,
  citizens: CitizenProfile[]
): { lipunan_index: number; mamamayan_index: number; nation_score: number } {
  const lipunanAvg =
    LIPUNAN_KEYS.reduce((acc, k) => acc + clamp(lipunan[k]), 0) / LIPUNAN_KEYS.length;
  const mamamayanAvg =
    citizens.reduce((acc, c) => acc + computeCitizenScore(c), 0) /
    Math.max(1, citizens.length);

  const lipunan_index = round1(lipunanAvg * 10);
  const mamamayan_index = round1(mamamayanAvg * 10);
  const nation_score = round1(lipunan_index + mamamayan_index);

  return { lipunan_index, mamamayan_index, nation_score };
}

export function createInitialNationState(studentId: string): NationState {
  const stats: LeadershipStats = { integrity: 50, malasakit: 50, foresight: 50 };
  const lipunan: LipunanMetrics = { ...INITIAL_LIPUNAN };
  const citizens = generateSeedCitizens(studentId);
  const indices = computeNationIndices(lipunan, citizens);

  return {
    student_id: studentId,
    stats,
    lipunan,
    citizens,
    ...indices,
    feed: [
      {
        id: 'seed-welcome',
        archetype: 'Public School Teachers',
        zone: 'Metro Core',
        quote:
          'Every lesson learned, quiz answered, and community task shapes our nation’s 1,000 citizens.',
        source_title: 'Republic Briefing',
        created_at: new Date().toISOString()
      }
    ],
    last_mentor_feedback:
      'Balance Integrity, Malasakit, and Foresight to multiply every gain across the 10 LIPUNAN pillars and 100 Mamamayan cohorts.',
    last_tick_week: getCurrentIsoWeekKey(),
    evaluated_ids: [],
    applied_event_ids: [],
    last_updated_at: new Date().toISOString()
  };
}

function applyDeltaToCitizen(
  c: CitizenProfile,
  attr: DynamicAttrKey,
  rawDelta: number,
  stats: LeadershipStats,
  policyMod: number,
  priorityMatched = false
): number {
  if (!rawDelta) return c[attr];
  const isPositiveGain = attr === 'patronage' ? rawDelta < 0 : rawDelta > 0;
  let adjusted = rawDelta;

  if (isPositiveGain) {
    const mult = attrMultiplier(attr, stats);
    const persuadFactor = 0.7 + (c.persuadability / 100) * 0.6;
    const priorityBoost = priorityMatched ? 1.5 : 1.0;
    adjusted = rawDelta * mult * persuadFactor * priorityBoost * policyMod;
  }

  adjusted = Math.max(-8, Math.min(8, adjusted));
  return round1(clamp(c[attr] + adjusted));
}

export function applyEvaluation(
  state: NationState,
  evalPayload: AiCivicEvaluation,
  referenceId: string,
  sourceTitle: string,
  isLearningGain = false
): NationState {
  if (referenceId && state.evaluated_ids.includes(referenceId)) {
    return state;
  }

  const nextStats: LeadershipStats = {
    integrity: round1(clamp(state.stats.integrity + (evalPayload.evaluation.player_stat_deltas.integrity || 0))),
    malasakit: round1(clamp(state.stats.malasakit + (evalPayload.evaluation.player_stat_deltas.malasakit || 0))),
    foresight: round1(clamp(state.stats.foresight + (evalPayload.evaluation.player_stat_deltas.foresight || 0)))
  };

  // Systemic pillar modifiers
  let policyMod = 1.0;
  if (state.lipunan.pamumuno_at_kaban < 30) policyMod *= 0.65;
  if (state.lipunan.tiwala_at_bayanihan >= 70) policyMod *= 1.2;
  if (isLearningGain && state.lipunan.edukasyon_at_inobasyon >= 70) policyMod *= 1.25;

  const nextLipunan: LipunanMetrics = { ...state.lipunan };
  for (const key of LIPUNAN_KEYS) {
    const raw = evalPayload.lipunan_deltas[key] || 0;
    if (!raw) continue;
    let delta = raw;
    if (raw > 0) {
      delta = raw * lipunanMultiplier(key, nextStats) * policyMod;
    } else if (state.lipunan.katotohanan_at_diskurso < 30) {
      delta = raw * 1.2; // Rumor fog magnifies backlash slightly
    }
    nextLipunan[key] = round1(clamp(nextLipunan[key] + Math.max(-10, Math.min(10, delta))));
  }

  const mods = evalPayload.citizen_modifiers || {};
  const nextCitizens: CitizenProfile[] = state.citizens.map((cit) => {
    const updated: CitizenProfile = { ...cit };

    const applyMap = (
      map: Partial<Record<DynamicAttrKey, number>> | undefined,
      priorityMatched: boolean
    ) => {
      if (!map) return;
      for (const attr of DYNAMIC_ATTR_KEYS) {
        const val = map[attr];
        if (!val) continue;
        updated[attr] = applyDeltaToCitizen(
          updated,
          attr,
          val,
          nextStats,
          policyMod,
          priorityMatched
        );
      }
    };

    applyMap(mods.global, false);
    applyMap(mods.by_zone?.[cit.zone], false);
    applyMap(mods.by_priority?.[cit.priority], true);
    applyMap(mods.by_kinship?.[cit.kinship], false);
    applyMap(mods.by_livelihood?.[cit.livelihood], false);

    return updated;
  });

  const now = new Date().toISOString();
  const newQuotes = (evalPayload.citizen_reactions || []).slice(0, 3).map((r, i) => ({
    id: `q-${Date.now()}-${i}`,
    archetype: r.archetype,
    zone: r.zone,
    quote: r.quote,
    source_title: sourceTitle,
    created_at: now
  }));

  const indices = computeNationIndices(nextLipunan, nextCitizens);

  return {
    ...state,
    stats: nextStats,
    lipunan: nextLipunan,
    citizens: nextCitizens,
    ...indices,
    feed: [...newQuotes, ...state.feed].slice(0, 25),
    last_mentor_feedback:
      evalPayload.evaluation.mentor_feedback || state.last_mentor_feedback,
    evaluated_ids: referenceId
      ? [...state.evaluated_ids, referenceId].slice(-200)
      : state.evaluated_ids,
    last_updated_at: now
  };
}

export function applyQuizNationBoost(
  state: NationState,
  correctCount: number,
  totalCount: number,
  quizRefId: string,
  quizTitle: string
): NationState {
  if (totalCount <= 0 || state.evaluated_ids.includes(quizRefId)) {
    return state;
  }

  const ratio = correctCount / totalCount;
  const mastery = ratio >= 0.8;
  const intelGain = Math.max(1, Math.min(4, Math.round(ratio * 4)));
  const discGain = Math.max(1, Math.min(3, Math.round(ratio * 3)));

  const evalPayload: AiCivicEvaluation = {
    evaluation: {
      suggested_bonus_xp: 0,
      player_stat_deltas: mastery
        ? { integrity: 1, foresight: 2 }
        : { foresight: ratio >= 0.5 ? 1 : 0 },
      mentor_feedback: mastery
        ? `Strong mastery (${correctCount}/${totalCount}) on "${quizTitle}". Citizens gained sharper Intelligence, Discernment, and Scrutiny.`
        : `Completed "${quizTitle}" (${correctCount}/${totalCount}). Your Nation earned a baseline Intelligence and Discernment boost.`
    },
    lipunan_deltas: {
      edukasyon_at_inobasyon: Math.max(1, Math.round(ratio * 4)) + (mastery ? 2 : 0),
      katotohanan_at_diskurso: Math.max(1, Math.round(ratio * 3))
    },
    citizen_modifiers: {
      global: {
        intelligence: intelGain,
        discernment: discGain,
        scrutiny: mastery ? 2 : 0
      },
      by_priority: {
        Education: { happiness: mastery ? 3 : 1, affinity: mastery ? 2 : 1 }
      }
    },
    citizen_reactions: [
      {
        archetype: 'High School Students',
        zone: 'Metro Core',
        quote: mastery
          ? 'Your strong quiz score raised the bar for critical thinking across classrooms!'
          : 'Reviewing the civic lessons helps us spot misinformation faster.'
      }
    ]
  };

  return applyEvaluation(state, evalPayload, quizRefId, quizTitle, true);
}

export function applyNationalEvent(
  state: NationState,
  event: NationalEvent
): NationState {
  if (!event.is_active || state.applied_event_ids.includes(event.id)) {
    return state;
  }

  const isDisaster = event.category === 'Disaster';
  const disasterMod = isDisaster
    ? state.lipunan.kalikasan_at_kahandaan < 30
      ? 2.0
      : state.lipunan.kalikasan_at_kahandaan >= 70
      ? 0.4
      : 1.0
    : 1.0;

  const nextLipunan: LipunanMetrics = { ...state.lipunan };
  for (const key of LIPUNAN_KEYS) {
    const raw = event.metric_deltas[key] || 0;
    if (!raw) continue;
    const adjusted = raw < 0 ? raw * disasterMod : raw;
    nextLipunan[key] = round1(clamp(nextLipunan[key] + adjusted));
  }

  const nextCitizens: CitizenProfile[] = state.citizens.map((c) => {
    if (event.affected_zone && c.zone !== event.affected_zone) return c;
    const nextC: CitizenProfile = { ...c };
    for (const attr of DYNAMIC_ATTR_KEYS) {
      const raw = event.citizen_deltas[attr];
      if (!raw) continue;
      const adjusted =
        attr === 'patronage'
          ? raw
          : raw < 0 && (attr === 'health' || attr === 'finances' || attr === 'security')
          ? raw * disasterMod
          : raw;
      nextC[attr] = round1(clamp(nextC[attr] + adjusted));
    }
    return nextC;
  });

  const now = new Date().toISOString();
  const indices = computeNationIndices(nextLipunan, nextCitizens);

  return {
    ...state,
    lipunan: nextLipunan,
    citizens: nextCitizens,
    ...indices,
    feed: [
      {
        id: `evtq-${event.id}`,
        archetype: 'National Advisory',
        zone: (event.affected_zone || 'Metro Core') as NationZone,
        quote: `${event.title}: ${event.description}`,
        source_title: `Event • ${event.category}`,
        created_at: now
      },
      ...state.feed
    ].slice(0, 25),
    applied_event_ids: [...state.applied_event_ids, event.id].slice(-100),
    last_updated_at: now
  };
}

export function applyWeeklyTick(state: NationState): NationState {
  const currentWeek = getCurrentIsoWeekKey();
  if (state.last_tick_week === currentWeek) return state;

  const { integrity, malasakit, foresight } = state.stats;
  const L = state.lipunan;

  const nextCitizens = state.citizens.map((c) => {
    let { health, intelligence, finances, security, happiness, affinity, trust, patronage, participation } = c;

    // Weekly passive effects from 70+ Leadership Stats
    if (integrity >= 70) {
      patronage -= 2;
      affinity += 2;
    }
    if (malasakit >= 70) {
      health += 2;
      affinity += 2;
    }
    if (foresight >= 70) {
      patronage -= 2;
      intelligence += 2;
      participation += 2;
    }

    // Weekly pillar milestones (70+) and crises (<30)
    if (L.pamumuno_at_kaban >= 70) trust += 3;
    if (L.batas_at_karapatan < 30) happiness -= 4;
    if (L.serbisyo_publiko < 30) happiness -= 4;
    if (L.serbisyo_publiko >= 70) intelligence += 2;
    if (L.kabuhayan_at_ekonomiya < 30 && (c.livelihood === 'Labor' || c.livelihood === 'Farming')) {
      finances -= 3;
    }
    if (L.kabuhayan_at_ekonomiya >= 70) patronage -= 3;
    if (L.kalusugan_at_kapakanan < 30) {
      health -= 5;
      finances -= 2;
    }
    if (L.kalusugan_at_kapakanan >= 70 && (c.livelihood === 'Labor' || c.livelihood === 'Unemployed')) {
      health += 2;
    }
    if (L.edukasyon_at_inobasyon < 30) intelligence -= 2;
    if (L.soberanya_at_ugnayang_panlabas < 30) security -= 4;
    if (L.soberanya_at_ugnayang_panlabas >= 70) {
      finances += 2;
      affinity += 2;
    }

    return {
      ...c,
      health: round1(clamp(health)),
      intelligence: round1(clamp(intelligence)),
      finances: round1(clamp(finances)),
      security: round1(clamp(security)),
      happiness: round1(clamp(happiness)),
      affinity: round1(clamp(affinity)),
      trust: round1(clamp(trust)),
      patronage: round1(clamp(patronage)),
      participation: round1(clamp(participation))
    };
  });

  const indices = computeNationIndices(L, nextCitizens);

  return {
    ...state,
    citizens: nextCitizens,
    ...indices,
    last_tick_week: currentWeek,
    last_updated_at: new Date().toISOString()
  };
}

export function buildAiSnapshot(state: NationState) {
  const zoneAverages = ALL_ZONES.map((zone) => {
    const group = state.citizens.filter((c) => c.zone === zone);
    const n = Math.max(1, group.length);
    const avg = (k: DynamicAttrKey) =>
      Math.round(group.reduce((s, c) => s + c[k], 0) / n);
    return {
      zone,
      count: group.length,
      health: avg('health'),
      finances: avg('finances'),
      trust: avg('trust'),
      patronage: avg('patronage'),
      discernment: avg('discernment'),
      scrutiny: avg('scrutiny'),
      participation: avg('participation')
    };
  });

  return {
    leadershipStats: state.stats,
    lipunanMetrics: state.lipunan,
    nationScore: state.nation_score,
    zoneAverages
  };
}