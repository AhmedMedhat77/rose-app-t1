import type { TDiscountType } from "@/shared/lib/types/discount.types";
export type Coupon = {
  id: string;
  code: string;
  type: TDiscountType;
  value: string;
  minPurchase: string;
  maxDiscount: string | null;
  usageLimit: number | null;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FindCouponByCodeResult = { coupon: Coupon } | { coupon: null };
