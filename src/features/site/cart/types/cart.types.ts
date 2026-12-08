import { IProductOverview } from "@/features/site/products/types/product";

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
  discountType: "PERCENT" | "FIXED" | null;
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
  discountType: "PERCENT" | "FIXED" | null;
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
