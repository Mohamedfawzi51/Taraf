import { cn } from "@frontend/lib/utils";

type SectionTitleProps = {
  title: string;
  className?: string;
};

export function SectionTitle({ title, className }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "border-r-4 border-primary pr-4 text-headline-md font-semibold text-primary",
        className
      )}
    >
      {title}
    </h2>
  );
}
