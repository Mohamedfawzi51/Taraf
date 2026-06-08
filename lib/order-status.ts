export function mapOrderStatus(status: string) {
  const labels: Record<string, string> = {
    PENDING: "قيد الانتظار",
    PROCESSING: "قيد المعالجة",
    SHIPPED: "في الطريق",
    DELIVERED: "تم التوصيل",
    CANCELLED: "ملغي",
  };
  return labels[status] ?? status;
}
