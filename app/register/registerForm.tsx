"use client";

import { useState } from "react";
import { useAuth } from "@frontend/contexts/AuthProvider";
import { ApiClientError } from "@frontend/lib/api/client";
import { useRouter } from "next/navigation";

type RegisterFormProps = {
  title?: string;
  hint?: string;
};

export  function RegisterForm({
  title = "تسجيل الدخول",
  hint = "استخدم nasser@taraf.sa أو admin@taraf.sa — كلمة المرور: Taraf@123",
}: RegisterFormProps) {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register(email, password, name, phone );
      router.replace("/");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "فشل تسجيل الدخول"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-outline-variant/30 bg-surface-container p-8">
      <h2 className="mb-2 text-headline-md font-semibold text-on-surface">
        {title}
      </h2>
      <p className="mb-6 text-body-sm text-on-surface-variant">{hint}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="البريد الإلكتروني"
          required
          className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-4 py-3 text-body-sm text-on-surface focus:border-primary focus:outline-none"
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="الاسم الكامل"
          required
          className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-4 py-3 text-body-sm text-on-surface focus:border-primary focus:outline-none"
        />
          <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="رقم الهاتف (اختياري)"
          required
          className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-4 py-3 text-body-sm text-on-surface focus:border-primary focus:outline-none"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="كلمة المرور"
          required
          className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-4 py-3 text-body-sm text-on-surface focus:border-primary focus:outline-none"
        />
        {error && (
          <p className="text-body-sm text-error" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="gold-gradient w-full rounded-lg py-3 text-body-sm font-bold text-on-primary disabled:opacity-60"
        >
          {submitting ? "جاري الدخول..." : "دخول"}
        </button>
        <p className="text-body-sm text-on-surface-variant">
          لديك حساب بالفعل?{" "}
          <a href="/login" className="text-primary hover:underline">
            سجل الدخول
          </a>
        </p>
      </form>
    </div>
  );
}
