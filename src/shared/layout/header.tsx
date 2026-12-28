import Image from "next/image";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { ShoppingCartIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/shared/components/locale-switcher";
import { ShowOnPath } from "@/shared/components/show-deliver-on-path";
import { Input } from "@/shared/ui/input";
import { NotificationsMenu } from "@/features/site/notifications/components/notifications-menu";
import { NotificationToggle } from "@/features/site/notifications/components/notification-toggle";
import { SearchBar } from "@/features/site/search/components/search-bar";
import { WishlistLink } from "@/features/site/wishlist/components/wishlist-link";
import CartCount from "@/features/site/cart/components/cart-count";

import AuthMenu from "../components/auth-menu";
import { ThemeMode } from "../components/theme-mode";
import Deliver from "./deliver";
import { MobileNav } from "./mobile-nav";
import { NavBar } from "./navbar";

const CHECKOUT_PATHS = ["/checkout"];
const ICON_BUTTON =
  "text-zinc-700 dark:text-text-plain relative flex size-9 shrink-0 items-center justify-center rounded-md transition-colors";

export function Header() {
  const t = useTranslations("Header");

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Sticky rows 1-2 on mobile and tablet; from lg up the header element itself is sticky. */}
        <div className="bg-background dark:bg-bg-subtle sticky top-0 z-40 lg:static">
          <div className="px-4 pt-[max(env(safe-area-inset-top),0.625rem)] sm:px-9 lg:pt-[env(safe-area-inset-top)]">
            <div className="mx-auto flex w-full flex-col lg:flex-row">
              {/* Row 1 - mobile: menu trigger, logo, cart. Account, wishlist, notifications, language and theme live in the menu drawer. */}
              <div className="sm:hidden">
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <div className="flex shrink-0 items-center gap-1">
                    <MobileNav>
                      <LocaleSwitcher variant="drawer" />
                      <ThemeMode variant="drawer" />
                    </MobileNav>
                    <Link href="/" className="shrink-0">
                      <Image
                        src="/images/logo.png"
                        alt="Rose"
                        width={85}
                        height={80}
                        priority
                        className="w-17"
                      />
                    </Link>
                  </div>
                  <div className="flex gap-2.5">
                    <AuthMenu loginLabel={t("login")} />
                    <div className="border-border-muted dark:border-border-subtle flex items-center gap-2.5 border-s ps-2">
                      <WishlistLink className={ICON_BUTTON} />
                      <Link
                        href="/cart"
                        aria-label={t("cart")}
                        className={ICON_BUTTON}
                      >
                        <ShoppingCartIcon className="size-6" />
                        <CartCount />
                      </Link>
                      <NotificationsMenu label={t("notifications")} />
                      <NotificationToggle />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 1 - tablet: menu, logo, deliver (checkout only), account, wishlist, cart, notifications, language, theme. */}
              <div className="hidden w-full flex-wrap items-center gap-x-4 gap-y-2 py-2.5 sm:inline-flex lg:hidden">
                <div className="flex shrink-0 items-center gap-1">
                  <MobileNav />
                  <Link href="/" className="shrink-0">
                    <Image
                      src="/images/logo.png"
                      alt="Rose"
                      width={85}
                      height={80}
                      priority
                    />
                  </Link>
                </div>
                <div className="ms-auto flex">
                  <div className="flex pe-3">
                    <ShowOnPath paths={CHECKOUT_PATHS}>
                      <Deliver label={t("deliver")} />
                    </ShowOnPath>
                    <AuthMenu loginLabel={t("login")} />
                  </div>
                  <div className="border-border-muted dark:border-border-subtle flex items-center gap-1 border-s px-3 lg:px-4">
                    <WishlistLink className={ICON_BUTTON} />
                    <Link
                      href="/cart"
                      aria-label={t("cart")}
                      className={ICON_BUTTON}
                    >
                      <ShoppingCartIcon className="size-6" />
                      <CartCount />
                    </Link>
                    <NotificationsMenu label={t("notifications")} />
                    <NotificationToggle />
                  </div>
                  <div className="border-border-muted flex items-center gap-2 border-s">
                    <LocaleSwitcher />
                    <ThemeMode />
                  </div>
                </div>
              </div>

              {/* Row 2 - mobile and tablet: full-width search, always visible. */}
              <div className="mx-auto w-full max-w-3xl pb-2.5 lg:hidden">
                <SearchBar />
              </div>

              {/* Row 1 - desktop: logo, deliver (checkout only), search, account, wishlist, cart, notifications, language, theme. */}
              <div className="hidden w-full flex-wrap items-center gap-4 py-2.5 lg:flex lg:flex-nowrap lg:py-4.5">
                <div className="flex shrink-0 items-center gap-1">
                  <MobileNav />
                  <Link href="/" className="shrink-0">
                    <Image
                      src="/images/logo.png"
                      alt="Rose"
                      width={85}
                      height={80}
                      priority
                    />
                  </Link>
                </div>
                <ShowOnPath paths={CHECKOUT_PATHS}>
                  <Deliver label={t("deliver")} />
                </ShowOnPath>
                <div className="min-w-0 grow lg:flex-1">
                  <Suspense
                    fallback={
                      <Input
                        variant="search"
                        placeholder={t("searchPlaceholder")}
                        aria-label={t("searchLabel")}
                        autoComplete="off"
                        className="h-11 w-full rounded-lg text-sm"
                      />
                    }
                  >
                    <SearchBar />
                  </Suspense>
                </div>
                <AuthMenu loginLabel={t("login")} />
                <div className="flex min-w-0 flex-none items-center gap-y-2 lg:shrink-0 lg:flex-nowrap">
                  <div className="border-border-muted dark:border-border-subtle flex gap-1 border-s px-4">
                    <WishlistLink className={ICON_BUTTON} />
                    <Link
                      href="/cart"
                      aria-label={t("cart")}
                      className={ICON_BUTTON}
                    >
                      <ShoppingCartIcon className="size-6" />
                      <CartCount />
                    </Link>
                    <NotificationsMenu label={t("notifications")} />
                  </div>
                  <LocaleSwitcher />
                  <ThemeMode />
                  <NotificationToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Secondary navigation (desktop) */}
        <NavBar />
      </header>

      {/* Mobile delivery strip (checkout only) - scrolls away; from sm up it lives inline in the row above. */}
      <ShowOnPath paths={CHECKOUT_PATHS}>
        <div className="static pb-2.5 sm:hidden">
          <Deliver label={t("deliver")} />
        </div>
      </ShowOnPath>
    </>
  );
}
