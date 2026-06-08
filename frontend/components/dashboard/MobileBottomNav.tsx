"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_ACCOUNT_NAV } from "@frontend/lib/constants/dashboard";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-outline-variant bg-surface-container px-4 md:hidden">
      {MOBILE_ACCOUNT_NAV.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "flex flex-col items-center",
              isActive ? "text-primary" : "text-on-surface-variant"
            )}
          >
            <MaterialIcon name={item.icon} filled={isActive} />
            <span className="mt-1 text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
