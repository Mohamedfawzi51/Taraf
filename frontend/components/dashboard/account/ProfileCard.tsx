"use client";

import Link from "next/link";
import type { ProfileResponse } from "@frontend/lib/api/types";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

type ProfileCardProps = {
  profile: ProfileResponse;
};

export function ProfileCard({ profile }: ProfileCardProps) {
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
              {profile.name}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              البريد الإلكتروني
            </span>
            <span className="text-body-sm font-semibold text-on-surface">
              {profile.email}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              رقم الجوال
            </span>
            <span className="text-body-sm font-semibold text-on-surface" dir="ltr">
              {profile.phone ?? "—"}
            </span>
          </div>
        </div>
      </div>
      <Link
        href="/profile"
        className="mt-8 flex items-center justify-center gap-2 text-primary transition-all hover:underline"
      >
        <span className="text-body-sm">تعديل البيانات</span>
        <MaterialIcon name="edit" />
      </Link>
    </div>
  );
}
