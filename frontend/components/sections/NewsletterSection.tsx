"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@frontend/lib/api/auth";
import { ApiClientError } from "@frontend/lib/api/client";
import { Button } from "@frontend/components/ui/Button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    try {
      await subscribeNewsletter(email);
      setStatus("success");
      setMessage("تم الاشتراك بنجاح!");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof ApiClientError ? err.message : "فشل الاشتراك"
      );
    }
  };

  return (
    <section className="bg-neutral px-margin-mobile py-section-gap md:px-margin-desktop">
      <div className="glass-card mx-auto max-w-4xl rounded-3xl border-primary/10 p-12 text-center">
        <h2 className="mb-6 text-display-lg-mobile font-bold text-on-background">
          كن أول من يعرف
        </h2>
        <p className="mb-10 text-on-surface-variant">
          اشترك في قائمتنا البريدية لتصلك أحدث المجموعات والعروض الحصرية
          للأعضاء فقط.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-md flex-col gap-4 md:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني"
            required
            className="flex-1 rounded-lg border-none bg-surface-container-high px-6 py-4 text-on-background placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:outline-none"
            aria-label="البريد الإلكتروني"
          />
          <Button
            type="submit"
            className="hover:scale-100"
            disabled={status === "loading"}
          >
            {status === "loading" ? "جاري..." : "اشتراك"}
          </Button>
        </form>
        {message && (
          <p
            className={`mt-4 text-body-sm ${status === "success" ? "text-secondary-light" : "text-error"}`}
            role="status"
          >
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
