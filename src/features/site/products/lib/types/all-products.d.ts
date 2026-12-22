export interface GetAllProductsParams {
  category?: string;
  occasion?: string;
  rating?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}
