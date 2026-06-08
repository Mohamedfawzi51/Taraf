"use client";

import type { ProfileResponse } from "@frontend/lib/api/types";

const TIER_LABELS: Record<string, string> = {
  GOLD: "المستوى الذهبي",
  ELITE: "المستوى النخبوي",
  PLATINUM: "المستوى البلاتيني",
};

type MembershipCardProps = {
  profile: ProfileResponse;
};

export function MembershipCard({ profile }: MembershipCardProps) {
  const RADIUS = 88;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const STROKE_OFFSET =
    CIRCUMFERENCE - (profile.progress / 100) * CIRCUMFERENCE;

  return (
    <div className="glass-card group relative overflow-hidden rounded-xl lg:col-span-8">
      <div className="absolute inset-0 bg-gradient-to-l from-primary/10 to-transparent opacity-50" />
      <div className="relative flex flex-col items-center justify-between gap-8 p-8 md:flex-row">
        <div className="space-y-4">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/20 px-4 py-1 font-label text-label-caps tracking-widest text-primary">
            {TIER_LABELS[profile.membershipTier] ?? profile.membershipTier}
          </span>
          <h2 className="text-display-lg-mobile font-bold text-on-surface">
            رصيدك الحالي:{" "}
            <span className="text-primary">
              {profile.loyaltyPoints.toLocaleString("ar-SA")} نقطة
            </span>
          </h2>
          <p className="max-w-md text-body-sm text-on-surface-variant">
            أنت الآن في قمة الفخامة. تبقى لك{" "}
            {profile.pointsToNextTier.toLocaleString("ar-SA")} نقطة للوصول إلى
            مرتبة &quot;{TIER_LABELS[profile.nextTier] ?? profile.nextTier}&quot;
            والاستمتاع بمزايا حصرية لا مثيل لها.
          </p>
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              className="gold-gradient rounded-lg px-8 py-3 text-body-sm font-bold text-on-primary transition-transform hover:scale-[1.02]"
            >
              استبدال النقاط
            </button>
            <button
              type="button"
              className="rounded-lg border border-outline-variant px-8 py-3 text-body-sm font-bold text-on-surface transition-colors hover:bg-surface-variant"
            >
              سجل النقاط
            </button>
          </div>
        </div>

        <div className="relative h-48 w-48 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 192 192">
            <circle
              cx="96"
              cy="96"
              r={RADIUS}
              fill="transparent"
              stroke="currentColor"
              strokeWidth="8"
              className="text-surface-variant"
            />
            <circle
              cx="96"
              cy="96"
              r={RADIUS}
              fill="transparent"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={STROKE_OFFSET}
              className="text-primary transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-display-lg-mobile font-bold text-primary">
              {profile.progress}%
            </span>
            <span className="font-label text-label-caps tracking-widest text-on-surface-variant">
              التقدم
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
