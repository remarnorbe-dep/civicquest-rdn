export const MIN_LEVEL = 0;
export const MAX_LEVEL = 100;
export const MIDGAME_CAP_LEVEL = 60;
export const ENDGAME_TIER1_CAP_LEVEL = 80;

export const MIDGAME_CAP_XP = 1500;
export const ENDGAME_TIER1_CAP_XP = 3440;
export const MAX_XP = 7000;

export interface LevelProgress {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progress: number;
  isMaxLevel: boolean;
}

const RANK_TITLES: ReadonlyArray<{ minLv: number; title: string }> = [
  { minLv: 0, title: 'Bagong Mamamayan' },
  { minLv: 15, title: 'Tagapagtanggol ng Karapatan' },
  { minLv: 35, title: 'Katuwang sa Pamayanan' },
  { minLv: 60, title: 'Tagapagplano ng Barangay' },
  { minLv: 81, title: 'Tagapanguna ng Reporma' },
  { minLv: 100, title: 'Bayani ng Pagbabago' }
];

/**
 * Exact integer XP required to advance from level (L - 1) to level L.
 */
export function getStepXp(level: number): number {
  const L = Math.floor(level);
  if (L <= MIN_LEVEL || L > MAX_LEVEL) return 0;

  if (L <= MIDGAME_CAP_LEVEL) {
    return 10 + Math.floor(L / 2);
  }

  if (L <= ENDGAME_TIER1_CAP_LEVEL) {
    return 55 + 4 * (L - MIDGAME_CAP_LEVEL);
  }

  return 136 + 4 * (L - ENDGAME_TIER1_CAP_LEVEL);
}

/**
 * Exact cumulative integer XP from Level 0 required to reach level L.
 */
export function getCumulativeXp(level: number): number {
  const L = Math.floor(level);
  if (L <= MIN_LEVEL) return 0;
  if (L >= MAX_LEVEL) return MAX_XP;

  if (L <= MIDGAME_CAP_LEVEL) {
    return 10 * L + Math.floor(L / 2) * Math.floor((L + 1) / 2);
  }

  if (L <= ENDGAME_TIER1_CAP_LEVEL) {
    const k = L - MIDGAME_CAP_LEVEL;
    return MIDGAME_CAP_XP + k * (57 + 2 * k);
  }

  const m = L - ENDGAME_TIER1_CAP_LEVEL;
  return ENDGAME_TIER1_CAP_XP + m * (138 + 2 * m);
}

/**
 * Computes current integer level (0..100), within-level XP, step cost,
 * clamped 0.0-1.0 UI progress ratio, and max-level flag from totalXp.
 */
export function getLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(
    0,
    Math.floor(Number.isFinite(totalXp) ? totalXp : 0)
  );

  if (safeXp >= MAX_XP) {
    return {
      level: MAX_LEVEL,
      currentLevelXp: 0,
      nextLevelXp: 0,
      progress: 1.0,
      isMaxLevel: true
    };
  }

  // Binary search across [0, 99] to handle multi-level jumps cleanly
  let low = MIN_LEVEL;
  let high = MAX_LEVEL - 1;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (getCumulativeXp(mid) <= safeXp) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  const level = low;
  const currentLevelXp = safeXp - getCumulativeXp(level);
  const nextLevelXp = getStepXp(level + 1);
  const progress =
    nextLevelXp > 0
      ? Math.min(1, Math.max(0, currentLevelXp / nextLevelXp))
      : 1.0;

  return {
    level,
    currentLevelXp,
    nextLevelXp,
    progress,
    isMaxLevel: false
  };
}

export function getCivicRank(level: number): string {
  const safeLevel = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, Math.floor(level)));
  return (
    [...RANK_TITLES].reverse().find((r) => safeLevel >= r.minLv)?.title ||
    'Bagong Mamamayan'
  );
}