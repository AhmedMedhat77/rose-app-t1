import type { ICategoryDetails } from "./category.types";
import type { TDiscountType } from "./discount.types";
import type { IOccasionsItem } from "./occasion.types";
import type { ITimeStamp } from "@/shared/lib/types/time";

export type { TDiscountType };

export type IProduct = {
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
};
// Types for product overview
interface IProductOverviewSubCategory extends ICategoryDetails {
  categoryId: string;
}

interface IUserPreview {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
}
interface IProductOverViewReview {
  id: string;
  userId: string;
  productId: string;
  headline: string;
  content: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  user: IUserPreview;
}

interface ICount {
  reviews: number;
  cartItems: number;
  wishlistItems: number;
  orderItems: number;
}

export interface IProductOverview extends IProduct {
  gallery: string[] | string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  category: ICategoryDetails;
  subCategory: IProductOverviewSubCategory | null;
  occasions: {
    id: string;
    productId: string;
    occasionId: string;
    createdAt: string;
    occasion: IOccasionsItem;
  }[];
  reviews: IProductOverViewReview[];
  _count: ICount;
}

export interface IProductReview extends ITimeStamp {
  id: string;
  userId: string;
  productId: string;
  headline: string;
  content: string;
  rating: number;
  user: IUserPreview;
  product: {
    id: string;
    title: string;
  };
}

export interface ProductCardProduct {
  id: string | number;
  title: string;
  cover?: string | null;
  stock: number;
  rating?: number | null;
  ratings?: number | null;
  price: number | string;
  discountType?: TDiscountType | null;
  discountValue?: number | string | null;
  createdAt?: string | Date | null;
}

export interface ProductFormProduct extends IProduct {
  gallery?: string | string[] | null;
  deletedAt?: string | null;
  occasions?: unknown[];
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
export type ProductsQueryProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export type TUpdateProductPayload = Partial<TAddProductPayload>;
