import { DASHBOARD_USER } from "@/lib/constants/dashboard";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export function ProfileCard() {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-outline-variant/30 bg-surface-container p-8 lg:col-span-4">
      <div>
        <h3 className="mb-6 text-headline-md font-semibold text-on-surface">
          الملف الشخصي
        </h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">الاسم</span>
            <span className="text-body-sm font-semibold text-on-surface">
              {DASHBOARD_USER.name}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              البريد الإلكتروني
            </span>
            <span className="text-body-sm font-semibold text-on-surface">
              {DASHBOARD_USER.email}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              رقم الجوال
            </span>
            <span className="text-body-sm font-semibold text-on-surface" dir="ltr">
              {DASHBOARD_USER.phone}
            </span>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="mt-8 flex items-center justify-center gap-2 text-primary transition-all hover:underline"
      >
        <span className="text-body-sm">تعديل البيانات</span>
        <MaterialIcon name="edit" />
      </button>
    </div>
  );
}
