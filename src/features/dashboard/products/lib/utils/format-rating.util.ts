export function formatRating(rating: number | string): string {
  const numericRating = Number(rating);

  if (!Number.isFinite(numericRating)) return "0";

  return Number.isInteger(numericRating)
    ? numericRating.toString()
    : numericRating.toFixed(2);
}
