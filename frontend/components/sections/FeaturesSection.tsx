import { FEATURES } from "@shared/constants/content";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";
import type { FeatureItem } from "@frontend/types";

const iconStyles: Record<FeatureItem["iconVariant"], string> = {
  secondary: "bg-secondary text-secondary-light",
  primary: "border border-primary/20 bg-primary/20 text-primary",
  neutral: "bg-surface-variant text-on-surface-variant",
};

function FeatureCard({ feature }: { feature: FeatureItem }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={cn(
          "mb-6 flex h-16 w-16 items-center justify-center rounded-full",
          iconStyles[feature.iconVariant]
        )}
      >
        <MaterialIcon name={feature.icon} className="text-3xl" />
      </div>
      <h3 className="mb-4 text-headline-md font-semibold">{feature.title}</h3>
      <p className="max-w-xs text-body-sm text-on-surface-variant">
        {feature.description}
      </p>
    </div>
  );
}

export function FeaturesSection({
  features = FEATURES,
}: {
  features?: FeatureItem[];
}) {
  return (
    <section className="container mx-auto px-margin-mobile py-section-gap md:px-margin-desktop">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
}
