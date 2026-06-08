/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@frontend/contexts/CartProvider";
import { NAV_LINKS } from "@frontend/lib/constants/navigation";
import { formatCount } from "@shared/format";
import { BrandLogo } from "@frontend/components/ui/BrandLogo";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { useAuth } from "@frontend/contexts/AuthProvider";

function isNavLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/products/")) return pathname.startsWith("/products/");
  if (href === "/collections") return pathname.startsWith("/collections");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { user } = useAuth();
  const usePrimaryIcons =
    pathname.startsWith("/products") ||
    pathname.startsWith("/collections") ||
    pathname.startsWith("/cart");

  return (
    <nav className="fixed top-0 z-50 h-20 w-full border-b border-white/10 bg-surface/80 shadow-sm backdrop-blur-3xl">
      <div className="flex h-full w-full flex-row-reverse items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link href="/" aria-label="الصفحة الرئيسية">
          <BrandLogo />
        </Link>

        <div className="hidden flex-row-reverse items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = isNavLinkActive(pathname, link.href);

            return (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={
                  isActive
                    ? "border-b-2 border-primary pb-1 font-bold text-primary"
                    : "text-on-surface-variant transition-colors hover:text-primary"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-row-reverse items-center gap-6">
          <button
            type="button"
            className="transition-opacity hover:opacity-80"
            aria-label="تغيير اللغة"
          >
            <MaterialIcon
              name="language"
              className={usePrimaryIcons ? "text-primary" : undefined}
            />
          </button>
          {user ? (
            <Link href="/profile" className="flex items-center">
              <img
                src={user?.avatar || "/default-avatar.png"}
                alt={user?.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            </Link>
          ) : (
            <Link
              href="/login"
              className="transition-opacity hover:opacity-80"
              aria-label="حسابي"
            >
              <MaterialIcon
                name="person"
                className={usePrimaryIcons ? "text-primary" : undefined}
              />
            </Link>
          )}
          <div className="relative">
            <Link
              href="/cart"
              className="transition-opacity hover:opacity-80"
              aria-label="سلة التسوق"
            >
              <MaterialIcon
                name="shopping_cart"
                filled={pathname.startsWith("/cart")}
                className={usePrimaryIcons ? "text-primary" : undefined}
              />
            </Link>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary font-label text-[10px] font-semibold tracking-widest text-on-primary">
                {formatCount(itemCount)}
              </span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
