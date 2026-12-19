import React from "react";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("categories", "/categories");

export default function CategoriesPage() {
  return <div className="text-3xl">CategoriesPAge</div>;
}
