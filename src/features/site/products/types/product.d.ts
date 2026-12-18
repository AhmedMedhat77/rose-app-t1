import { ITimeStamp } from "@/shared/lib/types/time";
import type { IProduct } from "@/shared/lib/types/product.types";

export type { IProduct } from "@/shared/lib/types/product.types";

export type IProductsMetadata = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type IProductsPayload = {
  data: IProduct[];
  metadata: IProductsMetadata;
};

// Types for product overview
export interface IProductOverviewOccasion {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface IProductOverViewCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface IProductOverViewSubCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  categoryId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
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
}

export interface IProductOverview extends IProduct {
  gallery: string[] | string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  category: IProductOverViewCategory;
  subCategory: IProductOverViewSubCategory | null;
  occasions: {
    id: string;
    productId: string;
    occasionId: string;
    createdAt: string;
    occasion: IProductOverviewOccasion;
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
