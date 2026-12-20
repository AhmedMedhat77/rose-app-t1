export const productQueryKeys = {
  detail: (productId: string) => ["products", "detail", productId] as const,
  related: (categoryId: string) => ["products", "related", categoryId] as const,
  search: (query: string) => ["products", "search", query] as const,
};
