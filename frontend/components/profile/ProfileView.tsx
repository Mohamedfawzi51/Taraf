"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { ApiClientError } from "@frontend/lib/api/client";
import {
  fetchProfile,
  updateProfile,
} from "@frontend/lib/api/auth";
import type { ProfileResponse, UserRole } from "@frontend/lib/api/types";
import { useAuth } from "@frontend/contexts/AuthProvider";
import { cn } from "@frontend/lib/utils";

const TIER_LABELS: Record<string, string> = {
  GOLD: "العضوية الذهبية",
  ELITE: "العضوية النخبوية",
  STANDARD: "العضوية الأساسية",
};

const ROLE_LABELS: Record<UserRole, string> = {
  CUSTOMER: "عميل",
  ADMIN: "مدير المتجر",
};

const DEFAULT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBR2leXTccHAClkYnrdn9C2wQderg-Pz6VJbFiBzCR_i2XPSSZfoFba7PFALzDKvq0h8wKN2FQpc9vWLcL8I8fj59zpEOrQqENLBpna5-zOGc-3bfu5--iC9dbXyEQ_wLhkZ59hSvzOv7Uq-42DrRXfef9FtqzkgRVRFlA08R7g-1DTls3WeCKoLhHtiIWrL2IcqXOInI2BoyoEkCL98lRgJxKq6bddxRzJvVlxWzlIg0IEOW5W1kLGez5zAkIMM_piTbmihQojJpw";

type FormState = {
  name: string;
  phone: string;
  avatar: string;
};

function getRoleFeatures(role: UserRole) {
  if (role === "ADMIN") {
    return {
      showLoyalty: false,
      showMembership: false,
      dashboardHref: "/admin",
      dashboardLabel: "لوحة الإدارة",
      dashboardIcon: "dashboard",
      accentClass: "border-secondary-light/30 bg-secondary-container/10",
      badgeClass: "bg-secondary-container/30 text-secondary-light",
    };
  }

  return {
    showLoyalty: true,
    showMembership: true,
    dashboardHref: "/account",
    dashboardLabel: "لوحة العميل",
    dashboardIcon: "person",
    accentClass: "border-primary/30 bg-primary/10",
    badgeClass: "bg-primary/20 text-primary",
  };
}

export function ProfileView() {
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [form, setForm] = useState<FormState>({ name: "", phone: "", avatar: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const role = (profile?.role ?? user?.role ?? "CUSTOMER") as UserRole;
  const features = useMemo(() => getRoleFeatures(role), [role]);

  const syncForm = useCallback((data: ProfileResponse) => {
    setForm({
      name: data.name,
      phone: data.phone ?? "",
      avatar: data.avatar ?? "",
    });
  }, []);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    fetchProfile()
      .then((data) => {
        setProfile(data);
        syncForm(data);
      })
      .catch(() => {
        setMessage({ type: "error", text: "تعذر تحميل الملف الشخصي" });
      })
      .finally(() => setLoading(false));
  }, [user, syncForm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const payload: { name?: string; phone?: string; avatar?: string } = {
        name: form.name.trim(),
        phone: form.phone.trim() || undefined,
      };

      if (form.avatar.trim()) {
        payload.avatar = form.avatar.trim();
      }

      const updated = await updateProfile(payload);
      setProfile(updated);
      syncForm(updated);
      await refreshUser();
      setEditing(false);
      setMessage({ type: "success", text: "تم حفظ التغييرات بنجاح" });
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err instanceof ApiClientError ? err.message : "فشل حفظ التغييرات",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (profile) syncForm(profile);
    setEditing(false);
    setMessage(null);
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-on-surface-variant">
        جاري تحميل الملف الشخصي...
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <div className="glass-card mx-auto max-w-md rounded-2xl p-10 text-center">
        <MaterialIcon name="lock" className="mb-4 text-4xl text-primary" />
        <p className="mb-6 text-on-surface-variant">
          يرجى تسجيل الدخول لعرض ملفك الشخصي
        </p>
        <Link
          href="/login"
          className="gold-gradient inline-block rounded-lg px-8 py-3 text-body-sm font-bold text-on-primary"
        >
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  const displayAvatar = (editing ? form.avatar : profile.avatar) || DEFAULT_AVATAR;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="glass-card relative overflow-hidden rounded-2xl p-8 md:p-10">
        <div className="absolute inset-0 bg-gradient-to-l from-primary/10 via-transparent to-transparent" />
        <div className="relative flex flex-col items-center gap-6 md:flex-row-reverse md:items-start md:gap-10">
          <div className="relative shrink-0">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-primary/40 p-1 md:h-36 md:w-36">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-container">
                <Image
                  src={displayAvatar}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  sizes="144px"
                />
              </div>
            </div>
            {editing && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-surface-container-high px-3 py-0.5 text-[10px] text-on-surface-variant">
                معاينة
              </span>
            )}
          </div>

          <div className="flex-grow text-center md:text-right">
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span
                className={cn(
                  "rounded-full px-3 py-1 font-label text-label-caps tracking-widest",
                  features.badgeClass
                )}
              >
                {ROLE_LABELS[role]}
              </span>
              {features.showMembership && (
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-label text-label-caps tracking-widest text-primary">
                  {TIER_LABELS[profile.membershipTier] ?? profile.membershipTier}
                </span>
              )}
            </div>
            <h1 className="text-display-lg-mobile font-bold text-on-surface md:text-display-lg">
              {profile.name}
            </h1>
            <p className="mt-2 text-body-sm text-on-surface-variant" dir="ltr">
              {profile.email}
            </p>
            <Link
              href={features.dashboardHref}
              className="mt-6 inline-flex items-center gap-2 text-body-sm font-semibold text-primary transition-colors hover:underline"
            >
              <MaterialIcon name={features.dashboardIcon} className="text-[18px]" />
              {features.dashboardLabel}
              <MaterialIcon name="arrow_back" className="text-[16px]" />
            </Link>
          </div>
        </div>
      </section>

      {features.showLoyalty && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass-card rounded-xl p-6 text-center">
            <MaterialIcon name="stars" filled className="mb-2 text-3xl text-primary" />
            <p className="text-body-sm text-on-surface-variant">النقاط</p>
            <p className="text-headline-md font-bold text-primary">
              {profile.loyaltyPoints.toLocaleString("ar-SA")}
            </p>
          </div>
          <div className="glass-card rounded-xl p-6 text-center">
            <MaterialIcon name="trending_up" className="mb-2 text-3xl text-secondary-light" />
            <p className="text-body-sm text-on-surface-variant">التقدم</p>
            <p className="text-headline-md font-bold">{profile.progress}%</p>
          </div>
          <div className="glass-card rounded-xl p-6 text-center">
            <MaterialIcon name="military_tech" className="mb-2 text-3xl text-primary" />
            <p className="text-body-sm text-on-surface-variant">المرتبة التالية</p>
            <p className="text-body-sm font-bold">
              {TIER_LABELS[profile.nextTier] ?? profile.nextTier}
            </p>
          </div>
        </section>
      )}

      {role === "ADMIN" && (
        <section
          className={cn(
            "flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between",
            features.accentClass
          )}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-container/30">
              <MaterialIcon name="admin_panel_settings" className="text-secondary-light" />
            </div>
            <div>
              <p className="font-semibold text-on-surface">صلاحيات الإدارة</p>
              <p className="text-body-sm text-on-surface-variant">
                يمكنك إدارة الطلبات والمخزون وإحصائيات المتجر
              </p>
            </div>
          </div>
          <Link
            href="/admin"
            className="gold-gradient shrink-0 rounded-lg px-6 py-3 text-center text-body-sm font-bold text-on-primary"
          >
            فتح لوحة الإدارة
          </Link>
        </section>
      )}

      <section className="glass-card rounded-2xl p-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-headline-md font-semibold text-on-surface">
            البيانات الشخصية
          </h2>
          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="flex items-center gap-2 text-body-sm font-semibold text-primary transition-colors hover:underline"
            >
              <MaterialIcon name="edit" className="text-[18px]" />
              تعديل
            </button>
          )}
        </div>

        {message && (
          <div
            role="alert"
            className={cn(
              "mb-6 rounded-lg px-4 py-3 text-body-sm",
              message.type === "success"
                ? "border border-secondary-light/30 bg-secondary-container/10 text-secondary-light"
                : "border border-error/30 bg-error/10 text-error"
            )}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Field
            label="الاسم الكامل"
            icon="person"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={!editing}
            required
          />

          <Field
            label="البريد الإلكتروني"
            icon="mail"
            value={profile.email}
            disabled
            hint="لا يمكن تغيير البريد الإلكتروني"
          />

          <Field
            label="رقم الجوال"
            icon="phone_iphone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            disabled={!editing}
            dir="ltr"
            placeholder="+966 5X XXX XXXX"
          />

          {editing && (
            <Field
              label="رابط الصورة الشخصية"
              icon="image"
              name="avatar"
              value={form.avatar}
              onChange={handleChange}
              dir="ltr"
              placeholder="https://..."
              hint="الصق رابط صورة صالحاً"
            />
          )}

          {editing && (
            <div className="flex flex-col gap-3 pt-4 sm:flex-row-reverse">
              <button
                type="submit"
                disabled={saving}
                className="gold-gradient flex flex-1 items-center justify-center gap-2 rounded-xl py-4 font-semibold text-on-primary disabled:opacity-60"
              >
                <MaterialIcon name="save" />
                {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-outline-variant py-4 text-body-sm text-on-surface-variant transition-colors hover:bg-surface-container-high disabled:opacity-60"
              >
                إلغاء
              </button>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}

type FieldProps = {
  label: string;
  icon: string;
  name?: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  dir?: "ltr" | "rtl";
  placeholder?: string;
  hint?: string;
};

function Field({
  label,
  icon,
  name,
  value,
  onChange,
  disabled,
  required,
  dir,
  placeholder,
  hint,
}: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-body-sm text-on-surface-variant">
        {label}
      </label>
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
          disabled
            ? "border-outline-variant/30 bg-surface-container/50"
            : "border-outline-variant bg-surface-container-high focus-within:border-primary"
        )}
      >
        <MaterialIcon
          name={icon}
          className={cn(
            "shrink-0 text-[20px]",
            disabled ? "text-outline" : "text-primary"
          )}
        />
        <input
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          dir={dir}
          placeholder={placeholder}
          className="w-full bg-transparent text-body-sm text-on-surface outline-none placeholder:text-on-surface-variant disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>
      {hint && (
        <p className="mt-1.5 text-[12px] text-on-surface-variant">{hint}</p>
      )}
    </div>
  );
}
