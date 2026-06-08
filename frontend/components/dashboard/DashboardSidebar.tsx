"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DashboardNavItem } from "@frontend/lib/constants/dashboard";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type DashboardSidebarProps = {
  variant: "account" | "admin";
  navItems: DashboardNavItem[];
  userName: string;
  membership: string;
  avatar: string;
  isOpen: boolean;
  onClose: () => void;
};

export function DashboardSidebar({
  variant,
  navItems,
  userName,
  membership,
  avatar,
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {variant === "admin" && isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onClose}
          aria-label="إغلاق القائمة"
        />
      )}

      <aside
        className={cn(
          "fixed right-0 z-40 flex h-full w-64 flex-col gap-4 border-l border-outline-variant bg-surface-container p-4 transition-transform duration-300",
          variant === "account" && "hidden md:flex",
          variant === "admin" &&
            (isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0")
        )}
      >
        {variant === "admin" && (
          <div className="mb-4 flex items-center justify-between">
            <span className="text-headline-md font-semibold text-primary">
              ترف
            </span>
            <button
              type="button"
              className="text-on-surface md:hidden"
              onClick={onClose}
              aria-label="إغلاق القائمة"
            >
              <MaterialIcon name="close" />
            </button>
          </div>
        )}

        <div
          className={cn(
            "flex items-center gap-4 px-2",
            variant === "account" ? "mb-8" : "mb-2"
          )}
        >
          <div
            className={cn(
              "overflow-hidden rounded-full border-primary",
              variant === "account"
                ? "h-12 w-12 border-2"
                : "h-10 w-10 border border-primary/20"
            )}
          >
            <Image
              src={avatar}
              alt={userName}
              width={48}
              height={48}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            {variant === "account" ? (
              <>
                <h3 className="text-headline-md font-semibold leading-tight text-primary">
                  {userName}
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  {membership}
                </p>
              </>
            ) : (
              <div className="flex flex-col">
                <span className="text-body-sm font-bold text-on-surface">
                  {userName}
                </span>
                <span className="mt-0.5 w-fit rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                  {membership}
                </span>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg p-3 transition-all duration-150",
                  isActive
                    ? "translate-x-1 bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-surface-bright"
                )}
              >
                <MaterialIcon name={item.icon} filled={isActive} />
                <span className="text-body-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-outline-variant pt-4">
          <button
            type="button"
            className={cn(
              "mb-4 w-full rounded-lg py-3 text-body-sm font-bold transition-all",
              variant === "account"
                ? "gold-gradient text-on-primary active:scale-95"
                : "bg-primary text-on-primary hover:opacity-90"
            )}
          >
            ترقية العضوية
          </button>
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 rounded-lg p-3 transition-colors",
              variant === "account"
                ? "text-error hover:bg-error/10"
                : "text-on-surface-variant hover:text-error"
            )}
          >
            <MaterialIcon name="logout" />
            <span className="text-body-sm">تسجيل الخروج</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
