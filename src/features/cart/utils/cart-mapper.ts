import type {
  ICartItem,
  ICartViewItem,
  IGuestCartItem,
  IGuestCartProduct,
} from "../types/cart.types";

// Map product data to the guest cart product shape
export function mapToGuestCartProduct(product: {
  id: string | number;
  title: string;
  cover?: string | null;
  stock: number;
  rating?: number | null;
  ratings?: number | null;
  price: string | number;
  discountType?: string | null;
  discountValue?: string | number | null;
}): IGuestCartProduct {
  return {
    id: String(product.id),
    title: product.title,
    cover: product.cover ?? "",
    stock: product.stock,
    rating: product.rating ?? 0,
    ratings: product.ratings ?? 0,
    price: String(product.price),
    discountType:
      product.discountType === "PERCENT" || product.discountType === "FIXED"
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
