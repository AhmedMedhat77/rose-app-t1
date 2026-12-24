"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Input } from "@/shared/ui/input";
import { ArrowLeft, Star, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDebouncedCallback } from "use-debounce";

import { useIsMobile } from "@/shared/hooks/use-mobile";
import { useProductsSearch } from "../hooks/use-products-search";
import { HighlightedText } from "./highlighted-text";

export function SearchBar() {
  const t = useTranslations("Header");
  const tSearch = useTranslations("Search");
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const updateDebouncedQuery = useDebouncedCallback((value: string) => {
    setDebouncedQuery(value.trim());
  }, 300);

  const { data, isFetching, isError } = useProductsSearch(
    debouncedQuery,
    isOpen,
  );

  const isSearching = debouncedQuery.length > 0;
  const products = data ?? [];
  const showTitle = !isSearching && products.length > 0;
  const showEmpty = !isFetching && !isError && products.length === 0;

  const renderProductDetails = (product: (typeof products)[number]) => (
    <>
      {product.cover ? (
        <Image
          src={product.cover}
          alt={product.title}
          width={64}
          height={64}
          className="size-16 rounded-lg object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="bg-bg-muted size-16 shrink-0 rounded-lg bg-[url(/images/logo.png)] bg-size-[40%] bg-center bg-no-repeat"
        />
      )}

      <div className="flex flex-1 flex-col gap-1">
        <span className="text-text-plain text-sm font-medium">
          <HighlightedText text={product.title} query={query} />
        </span>
        <span className="text-lg font-semibold">
          {product.price}{" "}
          <span className="text-text-plain text-xs font-normal">
            {tSearch("currency")}
          </span>
        </span>
      </div>

      <div className="flex items-center gap-1 text-sm">
        <Star className="size-4 fill-amber-500 text-amber-500" />
        <span>{tSearch("rating")}:</span>
        <span className="font-semibold">{product.rating}/5</span>
        <span className="text-text-info">
          ({product.ratings} {tSearch("ratings")})
        </span>
      </div>
    </>
  );

  const searchField = (
    <Input
      type="search"
      variant="search"
      value={query}
      ref={inputRef}
      onChange={(e) => {
        setQuery(e.target.value);
        updateDebouncedQuery(e.target.value);
        setIsOpen(true);
      }}
      onFocus={() => setIsOpen(true)}
      onKeyDown={(e) => {
        if (e.key !== "Escape") e.stopPropagation();
      }}
      placeholder={t("searchPlaceholder")}
      aria-label={t("searchLabel")}
      autoComplete="off"
      className="h-11 w-full rounded-lg text-sm"
    />
  );

  const clearSearch = query ? (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={tSearch("clear")}
      onClick={() => {
        updateDebouncedQuery.cancel();
        setQuery("");
        setDebouncedQuery("");
        inputRef.current?.focus();
      }}
      className="text-text-muted hover:text-text-default absolute inset-e-1 top-1/2 -translate-y-1/2 hover:bg-transparent"
    >
      <X className="size-4" />
    </Button>
  ) : null;

  const suggestionMessages = (
    <>
      {isSearching && isFetching && (
        <p className="px-4 py-3 text-sm">{tSearch("loading")}</p>
      )}
      {isError && <p className="px-4 py-3 text-sm">{tSearch("error")}</p>}
      {showEmpty && <p className="px-4 py-3 text-sm">{tSearch("empty")}</p>}
    </>
  );

  const renderProductSuggestions = (
    renderProduct: (product: (typeof products)[number]) => ReactNode,
  ) => products.map(renderProduct);

  useEffect(() => {
    if (!isMobile || !isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobile, isOpen]);

  if (isMobile === undefined) return null;

  if (isMobile) {
    if (isOpen) {
      return (
        <div className="bg-background fixed inset-0 z-50 h-dvh w-full overflow-y-auto">
          <div className="bg-background sticky top-0 z-40 pt-[max(env(safe-area-inset-top),0.625rem)]">
            <div className="mx-auto flex w-full items-center gap-2 px-4">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={tSearch("back")}
                onClick={() => setIsOpen(false)}
              >
                <ArrowLeft className="rtl:rotate-180" />
              </Button>
              <div className="relative min-w-0 flex-1">
                {searchField}
                {clearSearch}
              </div>
            </div>
          </div>
          <div className="px-4 pt-3 pb-6">
            {showTitle && (
              <h2 className="text-primary px-4 py-3 text-base">
                {tSearch("title")}
              </h2>
            )}
            {suggestionMessages}
            {products.length > 0 && (
              <ul>
                {renderProductSuggestions((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products/${product.id}`}
                      onClick={() => setIsOpen(false)}
                      className="hover:bg-bg-muted flex items-center gap-3 border-t p-3 transition-colors"
                    >
                      {renderProductDetails(product)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="w-full">
        <div className="relative mx-auto w-full">
          {searchField}
          {clearSearch}
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu
      open={isOpen}
      modal={false}
      onOpenChange={(open, details) => {
        if (!open && details.reason === "trigger-press") return;
        setIsOpen(open);
      }}
      onOpenChangeComplete={(open) => {
        if (open) inputRef.current?.focus();
      }}
    >
      <DropdownMenuTrigger
        nativeButton={false}
        render={<div className="relative mx-auto flex-1" />}
      >
        {searchField}
        {clearSearch}
      </DropdownMenuTrigger>

      <DropdownMenuContent className="max-h-96 p-0">
        {showTitle && (
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-primary px-4 py-3 text-base">
              {tSearch("title")}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
        )}
        {suggestionMessages}
        {renderProductSuggestions((product) => (
          <DropdownMenuItem
            key={product.id}
            className="border-t p-3"
            render={<Link href={`/products/${product.id}`} />}
          >
            {renderProductDetails(product)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
