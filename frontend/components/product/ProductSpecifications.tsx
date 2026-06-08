import type { ProductSpec } from "@frontend/types";
import { SectionTitle } from "@frontend/components/ui/SectionTitle";

type ProductSpecificationsProps = {
  specs: ProductSpec[];
};

export function ProductSpecifications({ specs }: ProductSpecificationsProps) {
  if (specs.length === 0) return null;

  return (
    <section className="mt-section-gap">
      <div className="flex flex-col gap-8">
        <SectionTitle title="المواصفات التقنية" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {specs.map((spec) => (
            <div key={spec.label} className="glass-surface space-y-2 rounded-lg p-6">
              <h3 className="font-label text-label-caps tracking-widest text-primary">
                {spec.label}
              </h3>
              <p className="text-body-lg text-on-surface">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
