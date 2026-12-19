import React from "react";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("contact", "/contact");

export default function ContactPage() {
  return <div className="text-3xl">ContactPage</div>;
}
