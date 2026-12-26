import { isDiscountType } from "@/shared/lib/types/discount.types";
import type { ProductCardProduct } from "@/shared/lib/types/product";

import type {
  ICartItem,
  ICartViewItem,
  IGuestCartItem,
  IGuestCartProduct,
} from "@/shared/lib/types/cart.types";

// Map product data to the guest cart product shape
export function mapToGuestCartProduct(
  product: ProductCardProduct,
): IGuestCartProduct {
  return {
    id: String(product.id),
    title: product.title,
    cover: product.cover ?? "",
    stock: product.stock,
    rating: product.rating ?? 0,
    ratings: product.ratings ?? 0,
    price: String(product.price),
    discountType: isDiscountType(product.discountType)
      ? product.discountType
      : null,
    discountValue:
      product.discountValue == null ? null : String(product.discountValue),
  };
}

// Map authenticated cart
export function mapCartItems(cartItems: ICartItem[]): ICartViewItem[] {
  return cartItems.map((item) => ({
    id: item.id,
    productId: item.productId,
    title: item.product.title,
    cover: item.product.cover,
    rating: item.product.rating,
    ratings: item.product.ratings,
    price: Number(item.product.price),
    discountType: item.product.discountType,
    discountValue:
      item.product.discountValue === null
        ? null
        : Number(item.product.discountValue),
    quantity: item.quantity,
    stock: item.product.stock,
  }));
}

// Map guest cart
export function mapGuestCartItems(
  guestItems: IGuestCartItem[],
): ICartViewItem[] {
  return guestItems.map((item) => ({
    id: item.productId,
    productId: item.productId,
    title: item.product.title,
    cover: item.product.cover,
    rating: item.product.rating,
    ratings: item.product.ratings,
    price: Number(item.product.price),
    discountType: item.product.discountType,
    discountValue:
      item.product.discountValue === null
        ? null
        : Number(item.product.discountValue),
    quantity: item.quantity,
    stock: item.product.stock,
  }));
}
