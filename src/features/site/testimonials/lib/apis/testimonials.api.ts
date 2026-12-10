import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { ITestimonial } from "../types/testimonials";

export default async function getAllTestimonials() {
  return apiFetch<{ data: ITestimonial[] }>("/testimonials", {
    next: { revalidate: 300 },
  });
}
