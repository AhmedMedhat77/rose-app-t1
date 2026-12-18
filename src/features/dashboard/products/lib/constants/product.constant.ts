export const PRODUCT_IMAGE_MAX_SIZE = 5 * 1024 * 1024;
export const PRODUCT_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
] as const;
export const PRODUCT_IMAGE_ACCEPT = ".jpg,.jpeg,.png,.gif,.webp";
export const PRODUCT_OPTIONS_PAGE_SIZE = 100;
export const PRODUCTS_QUERY_KEY = ["products"] as const;
export const PRODUCT_DEFAULT_DISCOUNT_TYPE = "PERCENT" as const;
export const PRODUCT_MAX_DISCOUNT = 100;
