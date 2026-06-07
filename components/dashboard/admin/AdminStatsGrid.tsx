import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { ADMIN_STATS } from "@/lib/constants/dashboard";
import { cn } from "@/lib/utils";

export function AdminStatsGrid() {
  return (
    <section className="grid grid-cols-1 gap-gutter md:grid-cols-4">
      {ADMIN_STATS.map((stat) => (
        <div
          key={stat.id}
          className="glass-card gold-glow space-y-4 rounded-xl p-6 transition-all"
        >
          <div className="flex items-start justify-between">
            <div className={cn("rounded-lg p-3", stat.iconClass)}>
              <MaterialIcon name={stat.icon} />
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
      ))}
    </section>
  );
}
