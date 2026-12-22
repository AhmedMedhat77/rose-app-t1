import type { ITimeStamp } from "@/shared/lib/types/time";

export interface ICategoryDetails extends ITimeStamp {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  immutable: boolean;
}

export interface ICategoriesItem extends ICategoryDetails {
  subCategories: [];
  _count: {
    products: number;
  };
}
