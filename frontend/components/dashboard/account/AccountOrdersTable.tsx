"use client";

import Image from "next/image";
import type { OrderListItem } from "@frontend/lib/api/types";
import { cn } from "@frontend/lib/utils";

type AccountOrdersTableProps = {
  orders: OrderListItem[];
};

export function AccountOrdersTable({ orders }: AccountOrdersTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-low lg:col-span-12 xl:col-span-8">
      <div className="flex items-center justify-between border-b border-outline-variant/30 p-8">
        <h3 className="text-headline-md font-semibold text-on-surface">
          آخر الطلبات
        </h3>
        <button
          type="button"
          className="text-body-sm text-primary hover:underline"
        >
          عرض الكل
        </button>
      </div>

      {orders.length === 0 ? (
        <p className="p-8 text-body-sm text-on-surface-variant">
          لا توجد طلبات بعد.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-surface-variant/50 font-label text-label-caps tracking-widest text-on-surface-variant">
                <th className="px-8 py-4">رقم الطلب</th>
                <th className="px-8 py-4">التاريخ</th>
                <th className="px-8 py-4">المنتجات</th>
                <th className="px-8 py-4">الحالة</th>
                <th className="px-8 py-4">الإجمالي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="transition-colors hover:bg-surface-bright"
                >
                  <td className="px-8 py-6 font-label tracking-widest">
                    #{order.id}
                  </td>
                  <td className="px-8 py-6 text-body-sm text-on-surface-variant">
                    {order.date}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex -space-x-2 space-x-reverse">
                      {order.images.map((image, index) => (
                        <div
                          key={index}
                          className="relative h-10 w-10 overflow-hidden rounded-lg border-2 border-surface bg-surface-container-high"
                        >
                          <Image
                            src={image}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={cn(
                        "rounded px-3 py-1 text-body-sm",
                        order.status === "في الطريق" &&
                          "bg-secondary-container/20 text-secondary-light",
                        order.status === "تم التوصيل" &&
                          "bg-surface-variant text-on-surface-variant"
                      )}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-semibold text-primary">
                    {order.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
