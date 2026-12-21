/** Whole percentages that add up to 100 (largest remainder method). */
export function toPercentages(counts: number[]): number[] {
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (total === 0) return counts.map(() => 0);

  const exact = counts.map((count) => (count * 100) / total);
  const percentages = exact.map(Math.floor);
  const leftover = 100 - percentages.reduce((sum, value) => sum + value, 0);

  exact
    .map((value, index) => ({ index, remainder: value - percentages[index] }))
    .sort((a, b) => b.remainder - a.remainder)
    .slice(0, leftover)
    .forEach(({ index }) => percentages[index]++);

  return percentages;
}
