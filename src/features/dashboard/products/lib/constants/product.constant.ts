export const PRODUCT_IMAGE_MAX_SIZE = 5 * 1024 * 1024; // 5 MB
export const PRODUCT_GALLERY_MAX_COUNT = 5;
export const PRODUCT_TOTAL_IMAGE_MAX_SIZE = 25 * 1024 * 1024; // 25 MB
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
