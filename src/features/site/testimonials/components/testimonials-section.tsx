import React from "react";
import TestimonialsTitle from "./testimonials-title";
import TestimonialsClient from "./testimonials-client";
import getAllTestimonials from "../lib/apis/testimonials.api";

export default async function Testimonials() {
  const allTestimonials = await getAllTestimonials();

  return (
    <>
      <TestimonialsTitle />
      <TestimonialsClient allTestimonials={allTestimonials} />
    </>
  );
}
