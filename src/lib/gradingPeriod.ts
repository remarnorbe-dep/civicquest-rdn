/** Saved in the `quarter` field. 1 and 2 are quarters; 3 is Term 3. */
export type GradingPeriod = 1 | 2 | 3;

/** Short badge label: "Q1", "Q2" or "Term 3". */
export function periodLabel(period: GradingPeriod): string {
  return period === 3 ? 'Term 3' : `Q${period}`;
}
