import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@frontend/lib/constants/navigation";

type DashboardFooterProps = {
  tagline?: string;
};

export function DashboardFooter({
  tagline = "وجهتكم الأولى للفخامة والرقي في قلب العالم العربي.",
}: DashboardFooterProps) {
  return (
    <footer className="mt-20 w-full border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex w-full max-w-container-max flex-col items-center justify-between gap-8 px-margin-mobile py-12 md:flex-row-reverse md:px-margin-desktop">
        <div className="flex flex-col items-center gap-4 md:items-end">
          <h2 className="text-headline-md font-semibold text-primary">
            {SITE.name}
          </h2>
          <p className="max-w-xs text-center text-body-sm text-on-surface-variant md:text-right">
            {tagline}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-body-sm text-on-surface-variant underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <p className="text-body-sm text-on-surface-variant">{SITE.copyright}</p>
      </div>
    </footer>
  );
}
