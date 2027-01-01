/**
 * Nation Quiz engine: turns a list of right/wrong answers into the state of
 * the nation on the Philippine map.
 *
 * It knows nothing about questions, subjects, XP or React, so any quiz of any
 * length can drive it. Lengths other than 10 are scaled to the 0-10 outcome scale.
 */

import type { RegionId } from '../data/philippinesMap';

export type CrisisId =
  | 'corruption'
  | 'flood'
  | 'fire'
  | 'typhoon'
  | 'brownout'
  | 'unrest'
  | 'collapse';

export type SkyKey =
  | 'golden'
  | 'bright'
  | 'hopeful'
  | 'dusk'
  | 'overcast'
  | 'storm'
  | 'smog'
  | 'amber'
  | 'red'
  | 'ash'
  | 'black';

export type PowerState = 'on' | 'flicker' | 'off';

export interface NationScene {
  /** 0-10. Each step develops another part of the country. */
  growth: number;
  sky: SkyKey;
  rain: boolean;
  power: PowerState;
  crises: CrisisId[];
  /** 0 intact, 1 worn, 2 heavily damaged, 3 ruins */
  ruin: 0 | 1 | 2 | 3;
  /** Streak glow and celebration */
  momentum: boolean;
  festive: boolean;
  construction: boolean;
  /** The last light still burning (1/10) */
  lastLantern: boolean;
}

/** A point on the map the camera flies to. Null keeps the whole country in view. */
export interface MapFocus {
  x: number;
  y: number;
}

export interface NationEvent {
  kind: 'growth' | 'repair' | 'crisis';
  label: string;
  place: string;
  focus: MapFocus | null;
  /** 1-10. How hard a crisis hits. */
  severity: number;
}

export interface LiveNation {
  scene: NationScene;
  correct: number;
  streak: number;
  status: { label: string; color: string };
  lastEvent: NationEvent | null;
}

export interface NationOutcome {
  tier: number;
  name: string;
  subtitle: string;
  message: string;
  color: string;
}

export interface GrowthSite extends MapFocus {
  label: string;
  place: string;
  /** Regions that light up at this step */
  regions: RegionId[];
}

/** What each step of growth builds, and where. Index 0 is growth 1. */
export const GROWTH_SITES: GrowthSite[] = [
  { label: '+Infrastructure', place: 'Eastern Visayas', x: 186, y: 197, regions: ['VIII'] },
  { label: '+Clean Water', place: 'Central Luzon', x: 97, y: 124, regions: ['III', 'II'] },
  { label: '+Education', place: 'CALABARZON', x: 111, y: 155, regions: ['IV-A', 'V'] },
  { label: '+Public Health', place: 'Western Visayas', x: 136, y: 209, regions: ['VI', 'IX'] },
  { label: '+Clean Energy', place: 'Negros Island Region', x: 148, y: 236, regions: ['NIR', 'BARMM'] },
  { label: '+Livelihood', place: 'Davao Region', x: 219, y: 287, regions: ['XI', 'XII'] },
  { label: '+Knowledge', place: 'Northern Mindanao', x: 190, y: 271, regions: ['X', 'XIII'] },
  { label: '+Transport', place: 'Central Visayas', x: 173, y: 238, regions: ['VII', 'MIMAROPA'] },
  { label: '+Green Grid', place: 'Ilocos Region', x: 93, y: 66, regions: ['I', 'CAR'] },
  { label: '+Public Trust', place: 'Metro Manila', x: 103, y: 142, regions: ['NCR'] }
];

interface CrisisInfo {
  label: string;
  repaired: string;
  place: string;
  focus: MapFocus | null;
}

const CRISIS_ORDER: CrisisId[] = [
  'corruption',
  'flood',
  'fire',
  'typhoon',
  'brownout',
  'unrest',
  'collapse'
];

// Corruption, brownout and collapse hit everywhere at once, so no one region is singled out.
const CRISES: Record<CrisisId, CrisisInfo> = {
  corruption: { label: 'Corruption Scandal', repaired: 'Corruption Exposed', place: 'Nationwide', focus: null },
  flood: { label: 'Severe Flooding', repaired: 'Floods Controlled', place: 'Caraga & Cagayan Valley', focus: { x: 208, y: 262 } },
  fire: { label: 'Fires Spreading', repaired: 'Fires Put Out', place: 'Cordillera & Davao', focus: { x: 103, y: 84 } },
  typhoon: { label: 'Super Typhoon', repaired: 'Relief Delivered', place: 'Bicol & Eastern Visayas', focus: { x: 184, y: 172 } },
  brownout: { label: 'National Brownout', repaired: 'Power Restored', place: 'Nationwide', focus: null },
  unrest: { label: 'Civil Unrest', repaired: 'Peace Restored', place: 'Major cities', focus: { x: 106, y: 142 } },
  collapse: { label: 'Nation Collapsing', repaired: 'Nation Stabilized', place: 'Nationwide', focus: null }
};

/** Scales a score to 0-10. 10 is only for a perfect score, 0 only for none correct. */
export function toNationTier(score: number, total: number): number {
  if (total <= 0 || score <= 0) return 0;
  if (score >= total) return 10;
  return Math.max(1, Math.floor((score * 10) / total));
}

export function getLiveNation(
  answers: boolean[],
  totalQuestions: number
): LiveNation {
  const total = Math.max(1, totalQuestions, answers.length);
  let correct = 0;
  let wrong = 0;
  let streak = 0;
  let lastEvent: NationEvent | null = null;
  // Severity 1-10 of each unresolved crisis, newest last.
  const open: number[] = [];

  for (const isCorrect of answers) {
    if (isCorrect) {
      correct += 1;
      streak += 1;
      const fixed = open.pop();
      const site = GROWTH_SITES[toNationTier(correct, total) - 1];
      if (fixed !== undefined) {
        const crisis = CRISES[crisisFor(fixed)];
        // Stay wide so the whole country is seen healing.
        lastEvent = {
          kind: 'repair',
          label: crisis.repaired,
          place: `${site.label} in ${site.place}`,
          focus: null,
          severity: 0
        };
      } else {
        lastEvent = {
          kind: 'growth',
          label: site.label,
          place: site.place,
          focus: { x: site.x, y: site.y },
          severity: 0
        };
      }
    } else {
      wrong += 1;
      streak = 0;
      const severity = Math.max(1, Math.ceil((wrong * 10) / total));
      open.push(severity);
      const crisis = CRISES[crisisFor(severity)];
      lastEvent = {
        kind: 'crisis',
        label: crisis.label,
        place: crisis.place,
        focus: crisis.focus,
        severity
      };
    }
  }

  const growth = toNationTier(correct, total);
  const worst = open.length > 0 ? Math.max(...open) : 0;
  const crises = [...new Set(open.map(crisisFor))];
  const ruin = worst >= 9 ? 3 : worst >= 7 ? 2 : worst >= 5 ? 1 : 0;

  let sky: SkyKey;
  if (worst >= 9) sky = 'ash';
  else if (worst >= 7) sky = 'red';
  else if (worst >= 5) sky = 'amber';
  else if (worst >= 3) sky = 'storm';
  else if (worst >= 1) sky = 'overcast';
  else if (growth >= 9) sky = 'golden';
  else if (streak >= 3 || growth >= 7) sky = 'bright';
  else if (growth >= 2) sky = 'hopeful';
  else sky = 'dusk';

  return {
    correct,
    streak,
    lastEvent,
    status: liveStatus(growth, worst),
    scene: {
      growth,
      sky,
      rain: crises.includes('flood') || crises.includes('typhoon'),
      power: ruin >= 2 ? 'off' : crises.includes('brownout') ? 'flicker' : 'on',
      crises,
      ruin,
      momentum: worst === 0 && streak >= 3,
      festive: growth >= 10,
      construction: false,
      lastLantern: false
    }
  };
}

function crisisFor(severity: number): CrisisId {
  return CRISIS_ORDER[Math.min(severity, CRISIS_ORDER.length) - 1];
}

function liveStatus(growth: number, worst: number) {
  if (worst >= 7) return { label: 'Near Collapse', color: '#f87171' };
  if (worst >= 5) return { label: 'Civil Unrest', color: '#f87171' };
  if (worst >= 3) return { label: 'In Crisis', color: '#fb923c' };
  if (worst >= 1) return { label: 'Unstable', color: '#fbbf24' };
  if (growth >= 10) return { label: 'Golden Age', color: '#fbbf24' };
  if (growth >= 9) return { label: 'Thriving Nation', color: '#34d399' };
  if (growth >= 7) return { label: 'Progressive Nation', color: '#34d399' };
  if (growth >= 4) return { label: 'Growing Nation', color: '#60a5fa' };
  if (growth >= 1) return { label: 'Rising Nation', color: '#fbbf24' };
  return { label: 'A Nation Begins', color: '#fbbf24' };
}

const OUTCOMES: Omit<NationOutcome, 'tier'>[] = [
  {
    name: 'Total Ruin',
    subtitle: 'Rebuild from zero',
    message:
      'Total ruin. Every choice matters—review the lesson and rebuild from zero.',
    color: '#94a3b8'
  },
  {
    name: 'Collapsed State',
    subtitle: 'One lantern still burns',
    message:
      'Your nation has fallen. Learn from these mistakes and lead again.',
    color: '#94a3b8'
  },
  {
    name: 'Fractured',
    subtitle: 'Civil Conflict',
    message:
      'Your nation is torn by conflict and mismanagement. Almost everything needs rebuilding.',
    color: '#f87171'
  },
  {
    name: 'Severe Decay',
    subtitle: 'Institutions Failing',
    message:
      'Public institutions are failing. Urgent reform and recovery are needed.',
    color: '#f87171'
  },
  {
    name: 'In Crisis',
    subtitle: 'Corruption & Unrest',
    message:
      'Corruption and neglect have taken hold. Your citizens are losing faith.',
    color: '#fb923c'
  },
  {
    name: 'On the Brink of Ruin',
    subtitle: 'Tipping Point',
    message:
      'Your nation is on the brink of ruin. One more crisis could tip it over.',
    color: '#fb923c'
  },
  {
    name: 'Struggling',
    subtitle: 'Fragile',
    message:
      'You need a lot of work for your nation. Key services are falling behind.',
    color: '#fbbf24'
  },
  {
    name: 'Developing',
    subtitle: 'Building Momentum',
    message:
      'Your nation is developing. The foundations are solid—keep building momentum.',
    color: '#60a5fa'
  },
  {
    name: 'Progressive',
    subtitle: 'Stable & Rising',
    message:
      'Your nation is stable and progressing well. A few better decisions will push it to greatness.',
    color: '#38bdf8'
  },
  {
    name: 'Prosperous',
    subtitle: 'Thriving',
    message:
      'Still prosperous and strong, with just a little room left for improvement.',
    color: '#34d399'
  },
  {
    name: 'Golden Age',
    subtitle: 'Prosperous Utopia',
    message:
      'Your nation is prosperous and a model for all! Every citizen thrives under your stewardship.',
    color: '#fbbf24'
  }
];

export function getNationOutcome(score: number, total: number): NationOutcome {
  const tier = toNationTier(score, total);
  return { tier, ...OUTCOMES[tier] };
}

const CALM: Omit<NationScene, 'growth' | 'sky'> = {
  rain: false,
  power: 'on',
  crises: [],
  ruin: 0,
  momentum: false,
  festive: false,
  construction: false,
  lastLantern: false
};

const FINAL_SCENES: NationScene[] = [
  { ...CALM, growth: 0, sky: 'black', power: 'off', ruin: 3, crises: ['collapse'] },
  { ...CALM, growth: 1, sky: 'ash', rain: true, power: 'off', ruin: 3, crises: ['collapse'], lastLantern: true },
  { ...CALM, growth: 2, sky: 'red', power: 'off', crises: ['corruption', 'fire', 'unrest', 'collapse'], ruin: 2 },
  { ...CALM, growth: 3, sky: 'amber', power: 'off', crises: ['corruption', 'fire', 'unrest'], ruin: 1 },
  { ...CALM, growth: 4, sky: 'smog', power: 'flicker', crises: ['corruption', 'fire', 'brownout'], ruin: 1 },
  { ...CALM, growth: 5, sky: 'storm', rain: true, power: 'flicker', crises: ['flood', 'typhoon'] },
  { ...CALM, growth: 6, sky: 'overcast', crises: ['flood'] },
  { ...CALM, growth: 7, sky: 'hopeful', construction: true },
  { ...CALM, growth: 8, sky: 'bright' },
  { ...CALM, growth: 9, sky: 'golden', momentum: true },
  { ...CALM, growth: 10, sky: 'golden', momentum: true, festive: true }
];

/** The fixed end-of-quiz map for a score, independent of answer order. */
export function getFinalScene(score: number, total: number): NationScene {
  return FINAL_SCENES[toNationTier(score, total)];
}
