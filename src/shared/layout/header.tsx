import Image from "next/image";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "@/shared/components/locale-switcher";
import { Link } from "@/i18n/navigation";
import { NavBar } from "./navbar";
import { ShoppingCartIcon } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import { NotificationsMenu } from "@/features/notifications/components/notifications-menu";
import { NotificationToggle } from "@/features/notifications/components/notification-toggle";
import { Input } from "@/shared/ui/input";
import { SearchBar } from "@/features/search/components/searchBar";
import AuthMenu from "../components/auth-menu";
import { WishlistLink } from "@/features/wishlist/components/wishlist-link";
import CartCount from "@/features/cart/components/cart-count";
import { ThemeMode } from "../components/theme-mode";
import Deliver from "./deliver";

const ICON_BUTTON =
  "text-zinc-700 relative flex size-9 shrink-0 items-center justify-center rounded-md transition-colors dark:text-text-plain";

export function Header() {
  const t = useTranslations("Header");

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-background dark:bg-bg-subtle px-4 sm:px-9">
        <div className="mx-auto flex w-full flex-wrap items-center gap-x-1 gap-y-0 lg:flex-nowrap lg:gap-y-3">
          {/* Menu + Logo */}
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
          <div className="flex w-full flex-wrap gap-4 py-2.5 lg:flex-nowrap lg:py-4.5">
            {/* Deliver to */}
            <div className="min-w-0 flex-none">
              <Deliver label={t("deliver")} />
            </div>

            {/* Search */}
            <div className="order-last mx-4 min-w-0 grow basis-full lg:order-0 lg:flex-1 lg:basis-auto">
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
            {/* Actions */}
            <div className="flex min-w-0 flex-none items-center gap-x-1 gap-y-2 sm:gap-x-2 lg:shrink-0 lg:flex-nowrap lg:gap-4">
              <div className="flex items-center">
                <WishlistLink className={ICON_BUTTON} />

                <Link
                  href="/cart"
                  aria-label={t("cart")}
                  className={ICON_BUTTON}
                >
                  <ShoppingCartIcon className="size-5" />
                  <CartCount />
                </Link>

                <NotificationsMenu label={t("notifications")} />
              </div>
              <div className="flex items-center">
                <LocaleSwitcher />
              </div>
              <div className="flex items-center">
                <ThemeMode />
              </div>

              <NotificationToggle />
            </div>
          </div>
        </div>
      </div>
      {/* Navigation (desktop strip, hidden below lg) */}
      <NavBar />
    </header>
  );
}
