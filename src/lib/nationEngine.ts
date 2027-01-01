import {
  INITIAL_LIPUNAN,
  LIPUNAN_KEYS,
  LIPUNAN_META,
  generateSeedCitizens
} from '../data/nationSeed';
import type {
  AiCivicEvaluation,
  CitizenMessageCategory,
  CitizenProfile,
  CitizenQuote,
  DynamicAttrKey,
  ImpactCitizenChange,
  ImpactMetricChange,
  ImpactStatChange,
  ImpactSummary,
  LeadershipStats,
  LipunanKey,
  LipunanMetrics,
  NationState,
  NationZone,
  NationalEvent,
  QuizHistoryItem,
  StudentProfile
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

export const ATTR_LABELS: Record<DynamicAttrKey, string> = {
  health: 'Health',
  intelligence: 'Intelligence',
  finances: 'Finances',
  security: 'Security',
  happiness: 'Happiness',
  affinity: 'Affinity',
  trust: 'Trust',
  patronage: 'Patronage',
  bayanihan: 'Bayanihan',
  discernment: 'Discernment',
  scrutiny: 'Scrutiny',
  participation: 'Participation'
};

export const ALL_ZONES: NationZone[] = [
  'Metro Core',
  'Trade Hub',
  'Agricultural',
  'Coastal',
  'Upland'
];

const CRISIS_THRESHOLD = 15;
const MILESTONE_THRESHOLD = 70;

const clamp = (n: number, min = 0, max = 100): number =>
  Math.max(min, Math.min(max, n));

const round1 = (n: number): number => Math.round(n * 10) / 10;

const fmtSigned = (n: number): string => (n > 0 ? `+${n.toFixed(1)}` : n.toFixed(1));

export function getStatMultiplier(val: number): number {
  const n = Math.floor(Math.max(0, Math.min(100, val)));
  if (n <= 20) return 1.0;
  return Number((1.1 + Math.floor((n - 1) / 10) * 0.1).toFixed(1));
}

export function getMultiplierLabel(val: number): string {
  return `${getStatMultiplier(val).toFixed(1)}x`;
}

export function getNextMultiplierHint(val: number): string {
  const n = Math.floor(Math.max(0, Math.min(100, val)));
  if (n <= 20) return 'Next: 1.3x at 21';
  if (n >= 91) return 'Max tier (2.0x)';
  const nextThreshold = (Math.floor((n - 1) / 10) + 1) * 10 + 1;
  const nextMult = getStatMultiplier(nextThreshold);
  return `Next: ${nextMult.toFixed(1)}x at ${nextThreshold}`;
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
  // All 3 Leadership Stats start at 0 (1.0x multiplier)
  const stats: LeadershipStats = { integrity: 0, malasakit: 0, foresight: 0 };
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
          'Our young nation starts with humble beginnings. Every lesson, quiz, quest, and task you complete will raise our 1,000 citizens.',
        source_title: 'Republic Founding',
        created_at: new Date().toISOString(),
        is_read: false,
        category: 'mentor'
      }
    ],
    last_mentor_feedback:
      'Build Integrity, Malasakit, and Foresight from 0 upward to unlock higher multipliers (1.3x at 21, 1.4x at 31, up to 2.0x at 91+).',
    last_impact_summary: null,
    last_tick_week: getCurrentIsoWeekKey(),
    evaluated_ids: [],
    applied_event_ids: [],
    last_updated_at: new Date().toISOString()
  };
}

function buildImpactSummary(params: {
  sourceLabel: string;
  title: string;
  mentorFeedback: string;
  prevState: NationState;
  nextStats: LeadershipStats;
  nextLipunan: LipunanMetrics;
  nextCitizens: CitizenProfile[];
  nextIndices: { lipunan_index: number; mamamayan_index: number; nation_score: number };
  quotes: CitizenQuote[];
}): ImpactSummary {
  const {
    sourceLabel,
    title,
    mentorFeedback,
    prevState,
    nextStats,
    nextLipunan,
    nextCitizens,
    nextIndices,
    quotes
  } = params;

  const statDefs: Array<{ key: keyof LeadershipStats; label: string }> = [
    { key: 'integrity', label: 'Integrity' },
    { key: 'malasakit', label: 'Malasakit' },
    { key: 'foresight', label: 'Foresight' }
  ];

  const stat_changes: ImpactStatChange[] = statDefs
    .map(({ key, label }) => {
      const before = prevState.stats[key];
      const after = nextStats[key];
      const delta = round1(after - before);
      return {
        key,
        label,
        before,
        after,
        delta,
        multBefore: getStatMultiplier(before),
        multAfter: getStatMultiplier(after)
      };
    })
    .filter((s) => Math.abs(s.delta) >= 0.05);

  const lipunan_changes: ImpactMetricChange[] = LIPUNAN_META.map((m) => {
    const before = prevState.lipunan[m.key];
    const after = nextLipunan[m.key];
    return {
      key: m.key,
      label: m.label,
      before,
      after,
      delta: round1(after - before)
    };
  })
    .filter((m) => Math.abs(m.delta) >= 0.05)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));

  const n = Math.max(1, nextCitizens.length);
  const citizen_changes: ImpactCitizenChange[] = DYNAMIC_ATTR_KEYS.map((key) => {
    let sumDelta = 0;
    let affected = 0;
    for (let i = 0; i < nextCitizens.length; i++) {
      const d = nextCitizens[i][key] - prevState.citizens[i][key];
      if (Math.abs(d) >= 0.05) affected++;
      sumDelta += d;
    }
    const avgDelta = round1(sumDelta / n);
    const isPositiveOutcome = key === 'patronage' ? avgDelta < 0 : avgDelta > 0;
    return {
      key,
      label: ATTR_LABELS[key],
      avgDelta,
      affectedResidents: affected * 10,
      isPositiveOutcome
    };
  })
    .filter((c) => Math.abs(c.avgDelta) >= 0.05)
    .sort((a, b) => Math.abs(b.avgDelta) - Math.abs(a.avgDelta));

  const lipunanPhrase =
    lipunan_changes.length > 0
      ? `your Nation's ${lipunan_changes
          .slice(0, 3)
          .map((m) => `${m.label} ${m.delta > 0 ? 'increased' : 'decreased'} by ${fmtSigned(m.delta)}`)
          .join(', ')}`
      : `your 10 LIPUNAN metrics held steady`;

  const citizenPhrase =
    citizen_changes.length > 0
      ? `Across your 1,000 citizens, ${citizen_changes
          .slice(0, 4)
          .map((c) => {
            if (c.key === 'patronage') {
              return c.avgDelta < 0
                ? `Patronage dropped by ${fmtSigned(c.avgDelta)} (less dependency)`
                : `Patronage rose by ${fmtSigned(c.avgDelta)} (more dependency)`;
            }
            return `${c.label} ${c.avgDelta > 0 ? 'increased' : 'decreased'} by ${fmtSigned(c.avgDelta)}`;
          })
          .join(', ')}.`
      : `Citizen attributes remained unchanged.`;

  const narrative = `Due to your last action/decision on "${title}", ${lipunanPhrase}. ${citizenPhrase}`;

  return {
    id: `imp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    source_label: sourceLabel,
    title,
    narrative,
    mentor_feedback: mentorFeedback,
    nation_score_before: prevState.nation_score,
    nation_score_after: nextIndices.nation_score,
    nation_score_delta: round1(nextIndices.nation_score - prevState.nation_score),
    lipunan_index_delta: round1(nextIndices.lipunan_index - prevState.lipunan_index),
    mamamayan_index_delta: round1(nextIndices.mamamayan_index - prevState.mamamayan_index),
    stat_changes,
    lipunan_changes,
    citizen_changes,
    quotes,
    created_at: new Date().toISOString()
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
  sourceLabel = 'Civic Action',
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

  let policyMod = 1.0;
  if (state.lipunan.pamumuno_at_kaban < CRISIS_THRESHOLD) policyMod *= 0.65;
  if (state.lipunan.tiwala_at_bayanihan >= MILESTONE_THRESHOLD) policyMod *= 1.2;
  if (isLearningGain && state.lipunan.edukasyon_at_inobasyon >= MILESTONE_THRESHOLD) policyMod *= 1.25;

  const nextLipunan: LipunanMetrics = { ...state.lipunan };
  for (const key of LIPUNAN_KEYS) {
    const raw = evalPayload.lipunan_deltas[key] || 0;
    if (!raw) continue;
    let delta = raw;
    if (raw > 0) {
      delta = raw * lipunanMultiplier(key, nextStats) * policyMod;
    } else if (state.lipunan.katotohanan_at_diskurso < CRISIS_THRESHOLD) {
      delta = raw * 1.2;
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
  const lipunanSum = Object.values(evalPayload.lipunan_deltas || {}).reduce(
    (acc, v) => acc + (Number(v) || 0),
    0
  );
  const statSum =
    (evalPayload.evaluation.player_stat_deltas.integrity || 0) +
    (evalPayload.evaluation.player_stat_deltas.malasakit || 0) +
    (evalPayload.evaluation.player_stat_deltas.foresight || 0);
  const derivedCategory: CitizenMessageCategory =
    sourceLabel === 'Weekly Quiz'
      ? 'mentor'
      : lipunanSum < 0 || statSum < 0
      ? 'complaint'
      : 'praise';

  const newQuotes: CitizenQuote[] = (evalPayload.citizen_reactions || []).slice(0, 3).map((r, i) => ({
    id: `q-${Date.now()}-${i}`,
    archetype: r.archetype,
    zone: r.zone,
    quote: r.quote,
    source_title: sourceTitle,
    created_at: now,
    is_read: false,
    category: derivedCategory
  }));

  const nextIndices = computeNationIndices(nextLipunan, nextCitizens);
  const mentorFeedback =
    evalPayload.evaluation.mentor_feedback || state.last_mentor_feedback;

  const impact = buildImpactSummary({
    sourceLabel,
    title: sourceTitle,
    mentorFeedback,
    prevState: state,
    nextStats,
    nextLipunan,
    nextCitizens,
    nextIndices,
    quotes: newQuotes
  });

  return {
    ...state,
    stats: nextStats,
    lipunan: nextLipunan,
    citizens: nextCitizens,
    ...nextIndices,
    feed: [...newQuotes, ...state.feed].slice(0, 40),
    last_mentor_feedback: mentorFeedback,
    last_impact_summary: impact,
    evaluated_ids: referenceId
      ? [...state.evaluated_ids, referenceId].slice(-200)
      : state.evaluated_ids,
    last_updated_at: now
  };
}

/** Quiz scores below this lower the Nation Score. */
export const QUIZ_PASS_RATIO = 0.6;
/** Share of the full quiz gain that reaches the Nation Score. */
const QUIZ_GAIN_FACTOR = 0.5;
/** Points lost per metric at 0% correct. Shrinks to nothing as the score nears passing. */
const QUIZ_MAX_LOSS = 1.9;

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
  const passed = ratio >= QUIZ_PASS_RATIO;
  const mastery = ratio >= 0.8;
  const loss = passed
    ? 0
    : -round1(QUIZ_MAX_LOSS * ((QUIZ_PASS_RATIO - ratio) / QUIZ_PASS_RATIO));
  // Passing earns a scaled-down gain; failing costs every metric the same loss.
  const gain = (full: number) =>
    passed ? round1(full * QUIZ_GAIN_FACTOR) : loss;

  const evalPayload: AiCivicEvaluation = {
    evaluation: {
      suggested_bonus_xp: 0,
      player_stat_deltas: mastery
        ? { integrity: 1, foresight: 2 }
        : passed
        ? { foresight: 1 }
        : {},
      mentor_feedback: mastery
        ? `Strong mastery (${correctCount}/${totalCount}) on "${quizTitle}". Citizens gained sharper Intelligence, Discernment, and Scrutiny.`
        : passed
        ? `Completed "${quizTitle}" (${correctCount}/${totalCount}). Your Nation earned a modest Intelligence and Discernment boost.`
        : `Scored ${correctCount}/${totalCount} on "${quizTitle}". A score of ${Math.round(QUIZ_PASS_RATIO * 100)}% or higher is needed to raise your Nation Score, so your Nation lost ground. Review the lesson and lead again.`
    },
    lipunan_deltas: {
      edukasyon_at_inobasyon: gain(ratio * 4 + (mastery ? 2 : 0)),
      katotohanan_at_diskurso: gain(ratio * 3)
    },
    citizen_modifiers: {
      global: {
        intelligence: gain(ratio * 4),
        discernment: gain(ratio * 3),
        scrutiny: gain(mastery ? 2 : 0)
      },
      by_priority: {
        Education: {
          happiness: gain(mastery ? 3 : 1),
          affinity: gain(mastery ? 2 : 1)
        }
      }
    },
    citizen_reactions: [
      {
        archetype: 'High School Students',
        zone: 'Metro Core',
        quote: mastery
          ? 'Your strong quiz score raised the bar for critical thinking across classrooms!'
          : passed
          ? 'Reviewing the civic lessons helps us spot misinformation faster.'
          : 'Weak decisions are hurting our schools. We need leaders who know the lesson.'
      }
    ]
  };

  return applyEvaluation(state, evalPayload, quizRefId, quizTitle, 'Weekly Quiz', true);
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
    ? state.lipunan.kalikasan_at_kahandaan < CRISIS_THRESHOLD
      ? 2.0
      : state.lipunan.kalikasan_at_kahandaan >= MILESTONE_THRESHOLD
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
  const evtCategory: CitizenMessageCategory =
    event.category === 'Disaster' || event.category === 'Disinfo'
      ? 'alert'
      : 'event';
  const evtQuote: CitizenQuote = {
    id: `evtq-${event.id}`,
    archetype: 'National Advisory',
    zone: (event.affected_zone || 'Metro Core') as NationZone,
    quote: `${event.title}: ${event.description}`,
    source_title: `Event • ${event.category}`,
    created_at: now,
    is_read: false,
    category: evtCategory
  };

  const nextIndices = computeNationIndices(nextLipunan, nextCitizens);

  return {
    ...state,
    lipunan: nextLipunan,
    citizens: nextCitizens,
    ...nextIndices,
    feed: [evtQuote, ...state.feed].slice(0, 40),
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

    if (integrity >= MILESTONE_THRESHOLD) {
      patronage -= 2;
      affinity += 2;
    }
    if (malasakit >= MILESTONE_THRESHOLD) {
      health += 2;
      affinity += 2;
    }
    if (foresight >= MILESTONE_THRESHOLD) {
      patronage -= 2;
      intelligence += 2;
      participation += 2;
    }

    if (L.pamumuno_at_kaban >= MILESTONE_THRESHOLD) trust += 3;
    if (L.batas_at_karapatan < CRISIS_THRESHOLD) happiness -= 4;
    if (L.serbisyo_publiko < CRISIS_THRESHOLD) happiness -= 4;
    if (L.serbisyo_publiko >= MILESTONE_THRESHOLD) intelligence += 2;
    if (L.kabuhayan_at_ekonomiya < CRISIS_THRESHOLD && (c.livelihood === 'Labor' || c.livelihood === 'Farming')) {
      finances -= 3;
    }
    if (L.kabuhayan_at_ekonomiya >= MILESTONE_THRESHOLD) patronage -= 3;
    if (L.kalusugan_at_kapakanan < CRISIS_THRESHOLD) {
      health -= 5;
      finances -= 2;
    }
    if (L.kalusugan_at_kapakanan >= MILESTONE_THRESHOLD && (c.livelihood === 'Labor' || c.livelihood === 'Unemployed')) {
      health += 2;
    }
    if (L.edukasyon_at_inobasyon < CRISIS_THRESHOLD) intelligence -= 2;
    if (L.soberanya_at_ugnayang_panlabas < CRISIS_THRESHOLD) security -= 4;
    if (L.soberanya_at_ugnayang_panlabas >= MILESTONE_THRESHOLD) {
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

export function getUnreadMessageCount(state: NationState | null): number {
  if (!state) return 0;
  return state.feed.filter((q) => !q.is_read).length;
}

export function markCitizenMessageRead(
  state: NationState,
  quoteId: string
): NationState {
  let changed = false;
  const feed = state.feed.map((q) => {
    if (q.id === quoteId && !q.is_read) {
      changed = true;
      return { ...q, is_read: true };
    }
    return q;
  });
  if (!changed) return state;
  return { ...state, feed, last_updated_at: new Date().toISOString() };
}

export function markAllCitizenMessagesRead(state: NationState): NationState {
  if (state.feed.every((q) => q.is_read)) return state;
  return {
    ...state,
    feed: state.feed.map((q) => (q.is_read ? q : { ...q, is_read: true })),
    last_updated_at: new Date().toISOString()
  };
}

export interface ChatRdnDigestInput {
  student: StudentProfile;
  nation: NationState;
  quizHistory: QuizHistoryItem[];
  recentCompletedTitles?: string[];
  pendingOfflineCount?: number;
}

export function buildChatRdnDigest({
  student,
  nation,
  quizHistory,
  recentCompletedTitles = [],
  pendingOfflineCount = 0
}: ChatRdnDigestInput): string {
  const statEntries: Array<[string, number]> = [
    ['Integrity', Math.round(nation.stats.integrity)],
    ['Malasakit', Math.round(nation.stats.malasakit)],
    ['Foresight', Math.round(nation.stats.foresight)]
  ];
  statEntries.sort((a, b) => b[1] - a[1]);
  const topStat = statEntries[0];
  const lowStat = statEntries[statEntries.length - 1];
  const avgMult = getStatMultiplier(
    (nation.stats.integrity + nation.stats.malasakit + nation.stats.foresight) / 3
  ).toFixed(1);

  const lipunanRanked = LIPUNAN_META.map((m) => ({
    label: m.label,
    val: round1(nation.lipunan[m.key])
  })).sort((a, b) => a.val - b.val);
  const weakestLipunan = lipunanRanked
    .slice(0, 3)
    .map((m) => `${m.label} (${m.val})`)
    .join(', ');
  const strongestLipunan = lipunanRanked
    .slice(-2)
    .reverse()
    .map((m) => `${m.label} (${m.val})`)
    .join(', ');

  const zoneAvgs = ALL_ZONES.map((zone) => {
    const group = nation.citizens.filter((c) => c.zone === zone);
    const n = Math.max(1, group.length);
    const avgScore =
      group.reduce((acc, c) => acc + computeCitizenScore(c), 0) / n;
    return { zone, avg: round1(avgScore) };
  }).sort((a, b) => a.avg - b.avg);
  const lowestZones = zoneAvgs
    .slice(0, 2)
    .map((z) => `${z.zone} (${z.avg})`)
    .join(', ');

  const recentQuizzes = quizHistory.slice(0, 3).map((q) => {
    const missed =
      q.missed_topics && q.missed_topics.length > 0
        ? ` | Missed: ${q.missed_topics.slice(0, 4).join('; ')}`
        : '';
    return `${q.title}: ${q.score}/${q.total_questions}${missed}`;
  });

  const mentorNotes = [
    nation.last_mentor_feedback,
    ...nation.feed
      .filter((q) => q.category === 'mentor')
      .map((q) => q.quote)
  ]
    .map((s) => String(s || '').trim())
    .filter(Boolean)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .slice(0, 3)
    .map((s) => s.slice(0, 140));

  const questLine =
    recentCompletedTitles.length > 0
      ? recentCompletedTitles.slice(0, 4).join(', ')
      : 'None yet';

  return [
    `STUDENT: ${student.full_name} (${student.section})`,
    `PROFILE: ${student.xp} XP | ${student.streak}-day streak | Avg Mult ${avgMult}x | Top Stat: ${topStat[0]} (${topStat[1]}) | Lowest Stat: ${lowStat[0]} (${lowStat[1]})`,
    `NATION: ${nation.nation_score.toFixed(1)}/2000 (LIPUNAN ${nation.lipunan_index.toFixed(1)}, MAMAMAYAN ${nation.mamamayan_index.toFixed(1)})`,
    `WEAKEST LIPUNAN: ${weakestLipunan}`,
    `STRONGEST LIPUNAN: ${strongestLipunan}`,
    `LOWEST ZONES: ${lowestZones}`,
    `RECENT QUIZZES: ${recentQuizzes.length > 0 ? recentQuizzes.join(' || ') : 'No quizzes taken yet'}`,
    `MENTOR NOTES: ${mentorNotes.length > 0 ? mentorNotes.join(' / ') : 'None yet'}`,
    `RECENT QUESTS/TASKS: ${questLine} | Pending Offline: ${pendingOfflineCount}`
  ].join('\n');
}