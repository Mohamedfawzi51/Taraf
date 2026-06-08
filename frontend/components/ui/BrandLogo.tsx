import { SITE } from "@frontend/lib/constants/navigation";

type BrandLogoProps = {
  showText?: boolean;
  size?: "sm" | "md";
};

export function BrandLogo({ showText = true, size = "md" }: BrandLogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const textClass =
    size === "sm"
      ? "text-headline-md font-semibold"
      : "text-display-lg-mobile font-bold hidden md:block";

  return (
    <div className="flex items-center gap-4">
      <div
        className={`${iconSize} flex shrink-0 items-center justify-center rounded-full gold-gradient`}
        aria-hidden
      >
        <span className="text-on-primary text-lg font-bold">{SITE.name[0]}</span>
      </div>
      {showText && (
        <span className={`${textClass} text-primary`}>{SITE.name}</span>
      )}
    </div>
  );
}
