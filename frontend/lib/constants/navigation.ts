import type { NavLink } from "@frontend/types";

export const NAV_LINKS: NavLink[] = [
  { label: "الرئيسية", href: "/" },
  { label: "المجموعات", href: "/collections" },
  { label: "الإصدارات الخاصة", href: "/products/royal-edition" },
  { label: "المصممون", href: "#" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "عن ترف", href: "#" },
  { label: "الشروط والأحكام", href: "#" },
  { label: "سياسة الخصوصية", href: "#" },
  { label: "تواصل معنا", href: "#" },
];

export const SITE = {
  name: "ترف",
  tagline: "ترف الفخامة",
  copyright: "جميع الحقوق محفوظة © ٢٠٢٤ ترف الفخامة",
} as const;
