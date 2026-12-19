export const PRODUCT_DISCOUNT_TYPES = ["PERCENT", "FIXED"] as const;
export type TDiscountType = (typeof PRODUCT_DISCOUNT_TYPES)[number];

export interface IProduct {
  id: string;
  title: string;
  description: string;
  rating: number;
  ratings: number;
  stock: number;
  price: string;
  discountType: TDiscountType | null;
  discountValue: string | null;
  cover: string;
  gallery?: string | string[] | null;
  categoryId: string;
  subCategoryId: string | null;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  category: { id: string; title: string };
  subCategory: { id: string; title: string } | null;
  occasions?: { occasionId: string }[];
  _count?: { reviews: number };
}

export interface TAddProductPayload {
  title: string;
  description?: string;
  stock: number;
  price: number;
  discountType?: TDiscountType;
  discountValue?: number;
  cover?: string;
  gallery?: string[];
  categoryId: string;
  occasionIds?: string[];
}

export type TUpdateProductPayload = Partial<TAddProductPayload>;
