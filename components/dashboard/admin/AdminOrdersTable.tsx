import { ADMIN_ORDERS } from "@/lib/constants/dashboard";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { cn } from "@/lib/utils";

export function AdminOrdersTable() {
  return (
    <section className="glass-card overflow-hidden rounded-xl">
      <div className="flex items-center justify-between border-b border-white/5 p-8">
        <h4 className="text-headline-md font-semibold">أحدث الطلبات</h4>
        <button
          type="button"
          className="text-body-sm text-on-surface-variant underline underline-offset-8 transition-colors hover:text-primary"
        >
          عرض الكل
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-surface-container-high">
            <tr className="text-body-sm text-on-surface-variant">
              <th className="px-8 py-4 font-normal">معرف الطلب</th>
              <th className="px-8 py-4 font-normal">العميل</th>
              <th className="px-8 py-4 font-normal">التاريخ</th>
              <th className="px-8 py-4 font-normal">المبلغ</th>
              <th className="px-8 py-4 font-normal">الحالة</th>
              <th className="px-8 py-4 font-normal" />
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {ADMIN_ORDERS.map((order) => (
              <tr
                key={order.id}
                className="transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-8 py-5 font-label text-body-sm tracking-widest">
                  #{order.id}
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-[10px] font-bold",
                        order.initialsClass
                      )}
                    >
                      {order.initials}
                    </div>
                    <span className="text-body-sm">{order.customer}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-body-sm text-on-surface-variant">
                  {order.date}
                </td>
                <td className="px-8 py-5 text-body-sm font-bold">
                  {order.total}
                </td>
                <td className="px-8 py-5">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-[10px] font-bold",
                      order.statusClass
                    )}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <button
                    type="button"
                    className="rounded-lg p-2 transition-all hover:bg-surface-variant"
                    aria-label="المزيد من الخيارات"
                  >
                    <MaterialIcon name="more_vert" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
