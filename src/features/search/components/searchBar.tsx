"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { Link } from "@/i18n/navigation";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { X } from "lucide-react";

import { HighlightedText } from "./HighlightedText";
import { useProductsSearch } from "../lib/hooks/use-products-search";
import { useIsMobile } from "@/shared/hooks/use-mobile";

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
      aria-label="Clear search"
      className="text-text-muted hover:text-text-default absolute inset-e-4 top-1/2 h-4 w-4 -translate-y-1/2 hover:bg-transparent"
    >
      <X className="size-4" />
    </Button>
  ) : null;

  const suggestions = (
    <>
      {showTitle && (
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-primary px-4 py-3 text-base">
            {tSearch("title")}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
      )}

      {isSearching && isFetching && (
        <p className="px-4 py-3 text-sm">{tSearch("loading")}</p>
      )}
      {isError && <p className="px-4 py-3 text-sm">{tSearch("error")}</p>}
      {showEmpty && <p className="px-4 py-3 text-sm">{tSearch("empty")}</p>}

      {products.map((product) => (
        <DropdownMenuItem
          key={product.id}
          className="border-t p-3"
          render={<Link href={`/products/${product.id}`} />}
        >
          <Image
            src={product.cover}
            alt={product.title}
            width={64}
            height={64}
            className="size-16 rounded-lg object-cover"
          />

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
        </DropdownMenuItem>
      ))}
    </>
  );

  useEffect(() => {
    if (isMobile && isOpen) {
      inputRef.current?.focus();
    }
  }, [isMobile, isOpen]);

  if (isMobile) {
    if (isOpen) {
      return (
        <div className="bg-background fixed inset-0 z-50 h-dvh w-full overflow-y-auto">
          <div className="bg-background sticky top-0 z-40 pt-[env(safe-area-inset-top)]">
            <div className="relative mx-auto w-full">
              {searchField}
              {clearSearch}
            </div>
          </div>
          <div className="px-4 pt-3 pb-6">{suggestions}</div>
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

        {isSearching && isFetching && (
          <p className="px-4 py-3 text-sm">{tSearch("loading")}</p>
        )}
        {isError && <p className="px-4 py-3 text-sm">{tSearch("error")}</p>}
        {showEmpty && <p className="px-4 py-3 text-sm">{tSearch("empty")}</p>}

        {products.map((product) => (
          <DropdownMenuItem
            key={product.id}
            className="border-t p-3"
            render={<Link href={`/products/${product.id}`} />}
          >
            <Image
              src={product.cover}
              alt={product.title}
              width={64}
              height={64}
              className="size-16 rounded-lg object-cover"
            />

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
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
