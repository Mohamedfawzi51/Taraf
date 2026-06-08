"use client";

import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type StatItem = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

const STAT_META: Record<
  string,
  { icon: string; iconClass: string }
> = {
  sales: { icon: "payments", iconClass: "bg-primary/20 text-primary" },
  orders: { icon: "shopping_bag", iconClass: "bg-secondary/20 text-secondary-light" },
  customers: { icon: "group", iconClass: "bg-emerald-500/20 text-emerald-400" },
  conversion: { icon: "trending_up", iconClass: "bg-blue-500/20 text-blue-400" },
};

type AdminStatsGridProps = {
  stats: StatItem[];
};

export function AdminStatsGrid({ stats }: AdminStatsGridProps) {
  return (
    <section className="grid grid-cols-1 gap-gutter md:grid-cols-4">
      {stats.map((stat) => {
        const meta = STAT_META[stat.id] ?? {
          icon: "analytics",
          iconClass: "bg-primary/20 text-primary",
        };
        return (
          <div
            key={stat.id}
            className="glass-card gold-glow space-y-4 rounded-xl p-6 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className={cn("rounded-lg p-3", meta.iconClass)}>
                <MaterialIcon name={meta.icon} />
              </div>
              <span
                className={cn(
                  "flex items-center gap-1 font-label text-[12px] tracking-widest",
                  stat.trend === "up" ? "text-emerald-400" : "text-error"
                )}
              >
                {stat.change}
                <MaterialIcon
                  name={stat.trend === "up" ? "trending_up" : "trending_down"}
                  className="text-[14px]"
                />
              </span>
            </div>
            <div>
              <p className="text-body-sm text-on-surface-variant">{stat.label}</p>
              <h3 className="text-headline-md font-bold">{stat.value}</h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}
