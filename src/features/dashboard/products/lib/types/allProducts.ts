import { IProduct } from "@/features/site/products/types/product";

export interface IProductCount {
  reviews: number;
  cartItems: number;
  wishlistItems: number;
  orderItems: number;
}

export interface IProductTable extends IProduct {
  _count: IProductCount;
}

export interface GetAllProductsParams {
  page?: number;
  limit?: number;
  search?: string;
}
