import type { TDiscountType } from "@/shared/lib/types/discount.types";
import { IProductOverview } from "@/shared/lib/types/product";

export type ICartProduct = IProductOverview;

// Minimal product data stored in the guest cart.
export interface IGuestCartProduct {
  id: string;
  title: string;
  cover: string;
  stock: number;
  rating: number;
  ratings: number;
  price: string;
  discountType: TDiscountType | null;
  discountValue: string | null;
}

export interface ICartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  product: ICartProduct;
}

export interface ICartViewItem {
  id: string;
  productId: string;
  title: string;
  cover: string;
  rating: number;
  ratings: number;
  price: number;
  discountType: TDiscountType | null;
  discountValue: number | null;
  quantity: number;
  stock: number;
}

export interface IGuestCartItem {
  productId: string;
  quantity: number;
  product: IGuestCartProduct;
}

export interface ICartResponse {
  cartItems: ICartItem[];
}

export interface IAddToCartPayload {
  productId: string;
  quantity: number;
}

export interface IAddToCartInput {
  product: IGuestCartProduct;
  quantity: number;
}

export interface IUpdateCartItemPayload {
  quantity: number;
}
