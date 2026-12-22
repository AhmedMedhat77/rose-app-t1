export enum TDiscountType {
  PERCENT = "PERCENT",
  FIXED = "FIXED",
}

export function isDiscountType(value: unknown): value is TDiscountType {
  return value === TDiscountType.PERCENT || value === TDiscountType.FIXED;
}
