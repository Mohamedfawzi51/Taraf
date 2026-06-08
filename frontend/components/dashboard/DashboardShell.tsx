"use client";

import { useState, type ReactNode } from "react";
import {
  ACCOUNT_NAV,
  ADMIN_NAV,
  DASHBOARD_USER,
} from "@frontend/lib/constants/dashboard";
import { DashboardFooter } from "@frontend/components/dashboard/DashboardFooter";
import { DashboardSidebar } from "@frontend/components/dashboard/DashboardSidebar";
import { DashboardTopBar } from "@frontend/components/dashboard/DashboardTopBar";
import { MobileBottomNav } from "@frontend/components/dashboard/MobileBottomNav";
import { cn } from "@frontend/lib/utils";

type DashboardShellProps = {
  variant: "account" | "admin";
  footerTagline?: string;
  children: ReactNode;
};

export function DashboardShell({
  variant,
  footerTagline,
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navItems = variant === "account" ? ACCOUNT_NAV : ADMIN_NAV;

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-on-surface">
      <DashboardSidebar
        variant={variant}
        navItems={navItems}
        userName={
          variant === "account"
            ? DASHBOARD_USER.greeting
            : DASHBOARD_USER.firstName
        }
        membership={DASHBOARD_USER.membership}
        avatar={
          variant === "account"
            ? DASHBOARD_USER.avatar
            : DASHBOARD_USER.adminAvatar
        }
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="md:pr-64">
        <DashboardTopBar
          variant={variant}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div
          className={cn(
            "p-margin-mobile md:p-margin-desktop",
            variant === "account" &&
              "mx-auto max-w-container-max space-y-12 pb-20 md:pb-0"
          )}
        >
          {children}
        </div>

        <DashboardFooter tagline={footerTagline} />
      </div>

      {variant === "account" && <MobileBottomNav />}
    </div>
  );
}
