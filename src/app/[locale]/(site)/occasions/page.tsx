import React from "react";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("occasions", "/occasions");

export default function OccasionsPage() {
  return <div className="text-3xl">OccasionsPage</div>;
}
