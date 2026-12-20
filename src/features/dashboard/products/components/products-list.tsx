// "use client";

// import { useSearchParams } from "next/navigation";

// import { Pagination } from "@/shared/ui/pagination";

// import useAllProducts from "../hooks/useAllProducts";
// import { ProductsSearch } from "./products-search";
// import { ProductsTable } from "./products-table";

// const toPositiveInt = (value: string | null, fallback: number) => {
//   const page = Number(value);
//   return Number.isInteger(page) && page > 0 ? page : fallback;
// };

// export function DashboardProductsList() {
//   const searchParams = useSearchParams();

//   const page = toPositiveInt(searchParams.get("page"), 1);
//   const limit = toPositiveInt(searchParams.get("limit"), 10);
//   const search = searchParams.get("search") ?? "";

//   const { data, isPending, isError } = useAllProducts({
//     page,
//     limit,
//     search,
//   });

//   return (
//     <div className="space-y-6">
//       <ProductsSearch />

//       {isPending ? (
//         <div className="py-10 text-center">Loading products...</div>
//       ) : isError || !data?.payload ? (
//         <div className="py-10 text-center text-destructive">
//           Failed to load products.
//         </div>
//       ) : (
//         <>
//           <ProductsTable products={data.payload.data} />

//           <Pagination
//             totalItems={data.payload.metadata.total}
//             pageSize={data.payload.metadata.limit}
//           />
//         </>
//       )}
//     </div>
//   );
// }

"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { Pagination } from "@/shared/ui/pagination";

import useAllProducts from "../hooks/useAllProducts";
import { ProductsSearch } from "./products-search";
import { ProductsTable } from "./products-table";

const toPositiveInt = (value: string | null, fallback: number) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
};

export function DashboardProductsList() {
  const t = useTranslations("Dashboard");
  const searchParams = useSearchParams();

  const page = toPositiveInt(searchParams.get("page"), 1);
  const limit = toPositiveInt(searchParams.get("limit"), 10);
  const search = searchParams.get("search") ?? "";

  const { data, isPending, isError } = useAllProducts({
    page,
    limit,
    search,
  });

  return (
    <div className="flex h-full flex-col gap-6">
      <section className="bg-bg-plain w-full rounded-2xl p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{t("AllProducts")}</h1>

          <Button
            nativeButton={false}
            variant="primary"
            aria-label={t("add-product")}
            render={<Link href="/dashboard/products/add" />}
          >
            <Plus aria-hidden="true" className="size-5.5" />
            <span className="hidden md:inline">{t("add-product")}</span>
          </Button>
        </header>

        <div>
          <ProductsSearch />

          {isPending ? (
            <div className="py-10 text-center">{t("loading-products")}</div>
          ) : isError || !data?.payload ? (
            <div className="text-destructive py-10 text-center">
              {t("products-error")}
            </div>
          ) : (
            <ProductsTable products={data.payload.data} />
          )}
        </div>
      </section>

      {data?.payload && (
        <div className="flex justify-center">
          <Pagination
            totalItems={data.payload.metadata.total}
            pageSize={data.payload.metadata.limit}
          />
        </div>
      )}
    </div>
  );
}
