"use client";

import { Suspense, useId, useRef, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Check, ChevronDown, Languages } from "lucide-react";
import { cn } from "cn";

const localeNames = { en: "English", ar: "العربية" };

/** Language links for the current path. `query` is kept so `page` and `limit` survive a locale change. */
function LocaleSwitcherLinks({ query }: { query: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations();
  const params = new URLSearchParams(query);
  const search = Object.fromEntries(params.entries());
  const otherLocales = routing.locales.filter((l) => l !== locale);

  return (
    <nav aria-label={t("language")} className="flex gap-3">
      {otherLocales.map((nextLocale) => (
        <Link
          key={nextLocale}
          href={query ? { pathname, query: search } : pathname}
          locale={nextLocale}
          lang={nextLocale}
          dir={nextLocale === "ar" ? "rtl" : "ltr"}
          className={`dark:text-text-plain border-border-muted dark:border-border-subtle focus-visible:outline-ring rounded-sm border-x px-3 py-3 text-sm font-bold whitespace-nowrap text-zinc-700 underline-offset-4 hover:underline focus-visible:outline-2 sm:text-xl lg:px-4 ${nextLocale === "ar" ? "font-arabic" : "font-english"}`}
        >
          {localeNames[nextLocale]}
        </Link>
      ))}
    </nav>
  );
}

/** Reads the URL search string. Must render under Suspense or static rendering bails out. */
function LocaleSwitcherWithQuery() {
  const searchParams = useSearchParams();
  return <LocaleSwitcherLinks query={searchParams.toString()} />;
}

type LocaleSwitcherProps = {
  variant?: "header" | "drawer";
};

/**
 * Locale links. The fallback omits the query until `useSearchParams` resolves.
 * `variant="drawer"` renders the collapsible language row used in the mobile menu.
 */
export function LocaleSwitcher({ variant = "header" }: LocaleSwitcherProps) {
  if (variant === "drawer") {
    return (
      <Suspense fallback={null}>
        <LocaleSwitcherDrawer />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<LocaleSwitcherLinks query="" />}>
      <LocaleSwitcherWithQuery />
    </Suspense>
  );
}

function LocaleSwitcherDrawer() {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Functions
  const closePanel = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleSelectLanguage = () => {
    closePanel();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
    }
  };

  const handleToggle = () => setIsOpen((open) => !open);

  // Variables (derived)
  const languages = routing.locales;
  const query = searchParams.toString();
  const params = new URLSearchParams(query);
  const search = Object.fromEntries(params.entries());
  const languageHref = () => (query ? { pathname, query: search } : pathname);

  return (
    <div onKeyDown={handleKeyDown} className="sm:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
        className="hover:bg-bg-muted focus-visible:outline-ring flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start text-base font-medium transition-colors focus-visible:outline-2"
      >
        <Languages aria-hidden="true" className="size-5 shrink-0" />
        <span className="flex-1">{t("language")}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "ms-auto size-5 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        className="grid transition-all duration-200 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            id={panelId}
            role="radiogroup"
            aria-label={t("language")}
            className="flex flex-col gap-1 p-3"
          >
            {languages.map((nextLocale) => {
              const isCurrent = nextLocale === locale;
              const label = localeNames[nextLocale];

              return (
                <Link
                  key={nextLocale}
                  href={languageHref()}
                  locale={nextLocale}
                  lang={nextLocale}
                  dir={nextLocale === "ar" ? "rtl" : "ltr"}
                  onClick={handleSelectLanguage}
                  role="radio"
                  aria-checked={isCurrent}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start text-sm font-medium transition-colors",
                    isCurrent
                      ? "bg-bg-muted text-text-primary"
                      : "text-text-plain hover:bg-bg-muted",
                  )}
                >
                  <span className="flex-1">{label}</span>
                  {isCurrent ? (
                    <Check
                      aria-hidden="true"
                      className="text-text-primary size-4.5 shrink-0"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
