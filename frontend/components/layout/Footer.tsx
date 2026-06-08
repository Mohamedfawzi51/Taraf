import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@frontend/lib/constants/navigation";
import { BrandLogo } from "@frontend/components/ui/BrandLogo";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

const SOCIAL_LINKS = [
  { icon: "public", href: "#", label: "Facebook" },
  { icon: "photo_camera", href: "#", label: "Instagram" },
  { icon: "share", href: "#", label: "Twitter" },
] as const;

export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant bg-surface-container-lowest">
      <div className="flex w-full flex-col items-center justify-between gap-8 px-margin-mobile py-section-gap md:flex-row-reverse md:px-margin-desktop">
        <div className="flex flex-col items-center gap-4 md:items-end">
          <div className="flex items-center gap-4">
            <BrandLogo size="sm" />
            <span className="text-headline-md font-semibold text-primary">
              {SITE.tagline}
            </span>
          </div>
          <div className="mt-4 flex gap-6">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="cursor-pointer text-on-surface-variant transition-colors hover:text-primary"
              >
                <MaterialIcon name={social.icon} />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-body-sm">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-on-surface-variant underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <p className="text-body-sm text-on-surface-variant opacity-60">
          {SITE.copyright}
        </p>
      </div>
    </footer>
  );
}
