import { REVENUE_CHART } from "@/lib/constants/dashboard";
import { cn } from "@/lib/utils";

export function RevenueChart() {
  return (
    <div className="glass-card flex min-h-[400px] flex-col rounded-xl p-8 lg:col-span-2">
      <div className="mb-10 flex items-center justify-between">
        <h4 className="text-headline-md font-semibold">نظرة عامة على الإيرادات</h4>
        <div className="flex gap-4">
          <span className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <span className="h-3 w-3 rounded-full bg-primary" />
            المبيعات
          </span>
          <span className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <span className="h-3 w-3 rounded-full bg-secondary-light" />
            المرتجعات
          </span>
        </div>
      </div>

      <div className="relative flex flex-grow items-end px-2">
        <div className="absolute inset-0 grid grid-rows-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-full border-t border-white/5" />
          ))}
        </div>
        <div className="relative flex h-48 w-full items-end justify-between gap-4">
          {REVENUE_CHART.map((bar) => (
            <div
              key={bar.label}
              className="flex h-full flex-col items-center justify-end gap-2"
            >
              <div
                className={cn(
                  "w-6 rounded-t-sm transition-all",
                  "active" in bar && bar.active
                    ? "bg-primary"
                    : "bg-primary/20 hover:bg-primary"
                )}
                style={{ height: bar.height }}
              />
              <span className="text-[10px] text-outline">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
