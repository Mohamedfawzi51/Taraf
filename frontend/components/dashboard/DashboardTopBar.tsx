"use client";

import Link from "next/link";
import { useState } from "react";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type DashboardTopBarProps = {
  variant: "account" | "admin";
  onMenuClick: () => void;
};

const STORE_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "المجموعات", href: "/collections" },
  { label: "الإصدارات الخاصة", href: "/products/royal-edition" },
] as const;

export function DashboardTopBar({ variant, onMenuClick }: DashboardTopBarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  if (variant === "account") {
    return (
      <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-surface/80 px-margin-mobile backdrop-blur-3xl md:px-margin-desktop">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-display-lg-mobile font-bold text-primary"
          >
            ترف
          </Link>
          <div className="hidden items-center gap-6 lg:flex">
            {STORE_LINKS.slice(0, 3).filter((l) => l.label !== "الإصدارات الخاصة").map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-body-lg text-on-surface-variant transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/collections"
              className="text-body-lg text-on-surface-variant transition-colors hover:text-primary"
            >
              المصممون
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div
            className={cn(
              "group relative hidden transition-transform md:block",
              searchFocused && "scale-105"
            )}
          >
            <input
              type="text"
              placeholder="ابحث عن الفخامة..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-64 rounded-full border-none bg-surface-container-high px-6 py-2 text-body-sm transition-all focus:ring-1 focus:ring-primary"
            />
            <MaterialIcon
              name="search"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              className="p-2 text-on-surface-variant transition-colors hover:text-primary"
              aria-label="سلة التسوق"
            >
              <MaterialIcon name="shopping_cart" />
            </Link>
            <button
              type="button"
              className="p-2 text-on-surface-variant transition-colors hover:text-primary"
              aria-label="تغيير اللغة"
            >
              <MaterialIcon name="language" />
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-surface/80 px-margin-mobile backdrop-blur-3xl md:px-margin-desktop">
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="text-on-surface md:hidden"
          onClick={onMenuClick}
          aria-label="فتح القائمة"
        >
          <MaterialIcon name="menu" />
        </button>
        <div className="hidden w-96 items-center rounded-full border border-outline-variant bg-surface-container px-4 py-2 md:flex">
          <MaterialIcon name="search" className="text-outline" />
          <input
            type="text"
            placeholder="ابحث عن طلبات، عملاء، أو منتجات..."
            className="w-full border-none bg-transparent text-body-sm placeholder:text-outline-variant focus:ring-0"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="mr-8 hidden items-center gap-6 md:flex">
          {STORE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body-lg text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative p-2 text-on-surface transition-colors hover:text-primary"
            aria-label="الإشعارات"
          >
            <MaterialIcon name="notifications" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
          </button>
          <Link
            href="/cart"
            className="p-2 text-on-surface transition-colors hover:text-primary"
            aria-label="سلة التسوق"
          >
            <MaterialIcon name="shopping_cart" />
          </Link>
          <button
            type="button"
            className="p-2 text-on-surface transition-colors hover:text-primary"
            aria-label="تغيير اللغة"
          >
            <MaterialIcon name="language" />
          </button>
        </div>
      </div>
    </header>
  );
}
