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
import VerticalDivider from "./vertical-divider";

const ICON_BUTTON =
  "text-zinc-700 relative flex size-9 shrink-0 items-center justify-center rounded-md transition-colors dark:text-text-plain";

export function Header() {
  const t = useTranslations("Header");

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-background dark:bg-bg-subtle px-9">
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

          {/* Deliver to */}
          <Deliver label={t("deliver")} />
          {/* Search */}
          <div className="order-last mx-4 w-full min-w-0 basis-full py-4.5 lg:order-0 lg:flex-1 lg:basis-auto">
            <Suspense
              fallback={
                <div className="h-11 w-full">
                  <Input
                    type="search"
                    placeholder={t("searchPlaceholder")}
                    aria-label={t("searchLabel")}
                    autoComplete="off"
                    className="h-11 w-full max-w-3xl rounded-lg text-sm"
                  />
                </div>
              }
            >
              <SearchBar />
            </Suspense>
          </div>

          {/* Actions */}
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-x-1 gap-y-2 py-4.5 sm:gap-x-2 lg:shrink-0 lg:flex-nowrap lg:gap-4">
            <AuthMenu loginLabel={t("login")} />
            <VerticalDivider />
            <div className="flex items-center">
              <WishlistLink className={ICON_BUTTON} />

              <Link href="/cart" aria-label={t("cart")} className={ICON_BUTTON}>
                <ShoppingCartIcon className="size-5" />
                <CartCount />
              </Link>

              <NotificationsMenu label={t("notifications")} />
            </div>
            <VerticalDivider />
            <div className="flex items-center">
              <LocaleSwitcher />
            </div>
            <VerticalDivider />
            <div className="flex items-center">
              <ThemeMode />
            </div>

            <NotificationToggle />
          </div>
        </div>

        {/* Navigation (desktop strip, hidden below lg) */}
        <NavBar />
      </div>
    </header>
  );
}
