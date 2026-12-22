import { TDiscountType } from "@/shared/lib/types/discount.types";

import { PRODUCT_MAX_DISCOUNT } from "../constants/product.constant";

export type TProductDiscountError = "invalid" | "range" | "exceeds-price";

interface TProductDiscountInput {
  price: number;
  discount: number;
  discountType: TDiscountType;
}

export function getProductDiscountError({
  price,
  discount,
  discountType,
}: TProductDiscountInput): TProductDiscountError | null {
  if (!Number.isFinite(discount) || discount < 0) return "invalid";

  if (discountType === TDiscountType.PERCENT) {
    return discount > PRODUCT_MAX_DISCOUNT ? "range" : null;
  }

  if (!Number.isFinite(price) || price < 0 || discount > price) {
    return "exceeds-price";
  }

  return null;
}
