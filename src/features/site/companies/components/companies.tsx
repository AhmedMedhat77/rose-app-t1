import React from "react";
import CompaniesTitle from "./companies-title";
import CompaniesImages from "./companies-images";

export default function Companies() {
  return (
    <section className="bg-bg-primary-fade dark:bg-bg-plain container my-10 rounded-[1.25rem] px-4 py-8 md:my-20 md:py-10">
      <CompaniesTitle />
      <CompaniesImages />
    </section>
  );
}
