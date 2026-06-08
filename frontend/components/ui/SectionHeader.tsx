import { cn } from "@frontend/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 flex items-end justify-between",
        className
      )}
    >
      <div>
        {eyebrow && (
          <span className="mb-2 block font-label text-label-caps uppercase tracking-widest text-secondary-light">
            {eyebrow}
          </span>
        )}
        <h2 className="text-headline-md font-semibold text-on-background">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
