"use client";

import { cn } from "@frontend/lib/utils";

type ChartPoint = {
  period: string;
  sales: number;
  returns: number;
};

type RevenueChartProps = {
  data: ChartPoint[];
};

export function RevenueChart({ data }: RevenueChartProps) {
  const maxSales = Math.max(...data.map((d) => d.sales), 1);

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
          {data.map((bar, index) => {
            const height = `${Math.max(8, (bar.sales / maxSales) * 100)}%`;
            return (
              <div
                key={bar.period}
                className="flex h-full flex-col items-center justify-end gap-2"
              >
                <div
                  className={cn(
                    "w-6 rounded-t-sm transition-all",
                    index === data.length - 2
                      ? "bg-primary"
                      : "bg-primary/20 hover:bg-primary"
                  )}
                  style={{ height }}
                />
                <span className="text-[10px] text-outline">{bar.period}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
