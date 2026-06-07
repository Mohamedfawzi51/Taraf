export type DashboardNavItem = {
  id: string;
  label: string;
  icon: string;
  href: string;
};

export const DASHBOARD_USER = {
  name: "ناصر القحطاني",
  firstName: "ناصر",
  greeting: "أهلاً، ناصر",
  email: "nasser@taraf.sa",
  phone: "+966 50 123 4567",
  membership: "عضوية ذهبية",
  tier: "المستوى الذهبي",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBR2leXTccHAClkYnrdn9C2wQderg-Pz6VJbFiBzCR_i2XPSSZfoFba7PFALzDKvq0h8wKN2FQpc9vWLcL8I8fj59zpEOrQqENLBpna5-zOGc-3bfu5--iC9dbXyEQ_wLhkZ59hSvzOv7Uq-42DrRXfef9FtqzkgRVRFlA08R7g-1DTls3WeCKoLhHtiIWrL2IcqXOInI2BoyoEkCL98lRgJxKq6bddxRzJvVlxWzlIg0IEOW5W1kLGez5zAkIMM_piTbmihQojJpw",
  adminAvatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCecpMaIacxOlXSUehOAFcHqlLEi8cUgvtAKOrNsLKC2hLJJ4-zbnkMBMT4KGaGv5Q_LdjxjFY4x8eptoQlZ_AE9xKQ4vCk4nrXmiTwW2Rq3rgaNgbFxZgKS8KMx7SMczwvomLpBPahvPHXByKMuZgFcAFHRiAb9nlPQYQbXoMbq8N64ju205Zgn6PW6HYooV-y8kjZ7HaYWOzDDfCbXqux4ZzOjp2xH0UumSUB9wPGpkJTJHSGk8YZUg5ThB_a0aYSUaH2-TtB6n8",
} as const;

export const ACCOUNT_NAV: DashboardNavItem[] = [
  { id: "dashboard", label: "لوحة التحكم", icon: "dashboard", href: "/account" },
  { id: "orders", label: "الطلبات", icon: "package", href: "/account/orders" },
  {
    id: "wallet",
    label: "المحفظة",
    icon: "account_balance_wallet",
    href: "/account/wallet",
  },
  {
    id: "addresses",
    label: "العناوين",
    icon: "location_on",
    href: "/account/addresses",
  },
  {
    id: "settings",
    label: "الإعدادات",
    icon: "settings",
    href: "/account/settings",
  },
  { id: "support", label: "الدعم", icon: "support_agent", href: "/account/support" },
];

export const ADMIN_NAV: DashboardNavItem[] = [
  { id: "dashboard", label: "لوحة التحكم", icon: "dashboard", href: "/admin" },
  { id: "orders", label: "الطلبات", icon: "package", href: "/admin/orders" },
  {
    id: "wallet",
    label: "المحفظة",
    icon: "account_balance_wallet",
    href: "/admin/wallet",
  },
  {
    id: "addresses",
    label: "العناوين",
    icon: "location_on",
    href: "/admin/addresses",
  },
  {
    id: "settings",
    label: "الإعدادات",
    icon: "settings",
    href: "/admin/settings",
  },
  { id: "support", label: "الدعم", icon: "support_agent", href: "/admin/support" },
];

export const MEMBERSHIP = {
  tier: "المستوى الذهبي",
  points: 12450,
  pointsToNext: 2550,
  nextTier: "النخبة",
  progress: 82,
} as const;

export const ACCOUNT_ORDERS = [
  {
    id: "TR-89231",
    date: "12 أكتوبر 2024",
    total: "3,450 ر.س",
    status: "في الطريق" as const,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDl4ZC3dsnrHNwuFCnzb9Lxsq5mshIfRfgnDffgkkbWHM5yEHPtJo1zaNSBs2PGhewPUf6ir0fu3B6Vv_5s_C3tZJolaQvLCsjtL-7aAxxPmWiO4-6h8sRwqYcglEQ0zo5V6JKJ6oeWsLfnPj1mbww6AIyI3s2geMPsCNZyeJazwWnrKYmZFjgbqyr55Cwq-0aRtPw6vo5Yx-U0AKwXPes6RpuXgI1zeGVJHA4oBhbQSO-J-odBUGQmATQTZxbm_nu1MvPqVubl9jE",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCaQfTbR_Is_ijwjaMQKCg-urucnrBnflrH-E3ysvSGyowVwW94CDO00uLH2Gz90pMRmEQNO8cgPIS2exh_fuHcUJPPL1dPcb42nhFeGyPqIp-KN0YkgDfc23pkm_9u36O8IoI5qiZuqrqoZvcsooKK0yYbZjIA_bEz7U4_SOccW8eKZbdUpiK3Bq4Ep3fsuRRUgwCkoKjLjD-Diiz3oeW-4gqZOXBE4uv0FULNZqbd7Cz0cxFxndl2DWmLsRkVtamrOhlWODIXDxw",
    ],
  },
  {
    id: "TR-89102",
    date: "05 أكتوبر 2024",
    total: "1,200 ر.س",
    status: "تم التوصيل" as const,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB_hH5Kon2-lw7a2llsl7-23l1Hr7nSCkY8o-QNu1AD6EiBr-wJ96AokxEWCL8ujX3JPcTAF_94HCOuf3lnsY9W7bJlobjTK1p0KG5-iCyTiLkXvSPrVmLLZZKNcw_dDbAfGug1GROeAbNrRHEwgENAuWih9COBysy_mPs9mtnXAS5cUI9m0LmulOdqU7OxPXLIjADKL4bWtjYmx7_rtR5Q34_sZBCYReWZloPmWqXs-2ZJkuxjMAMo42XeZh7mqr0vW-4ZNojFKOY",
    ],
  },
] as const;

export const SAVED_ADDRESSES = [
  {
    id: "home",
    label: "المنزل",
    icon: "home" as const,
    lines: ["حي الملقا، شارع الأمانة", "الرياض، المملكة العربية السعودية"],
    isDefault: true,
  },
  {
    id: "work",
    label: "العمل",
    icon: "work" as const,
    lines: ["مركز الملك عبدالله المالي", "الرياض، المملكة العربية السعودية"],
    isDefault: false,
  },
] as const;

export const ADMIN_STATS = [
  {
    id: "sales",
    label: "إجمالي المبيعات",
    value: "142,500.00 ر.س",
    change: "+12.5%",
    trend: "up" as const,
    icon: "payments",
    iconClass: "bg-primary/10 text-primary",
  },
  {
    id: "orders",
    label: "إجمالي الطلبات",
    value: "1,284 طلب",
    change: "+5.2%",
    trend: "up" as const,
    icon: "shopping_bag",
    iconClass: "bg-secondary/10 text-secondary-light",
  },
  {
    id: "customers",
    label: "عملاء جدد",
    value: "342 عميل",
    change: "-1.8%",
    trend: "down" as const,
    icon: "group",
    iconClass: "bg-tertiary/10 text-on-surface",
  },
  {
    id: "conversion",
    label: "معدل التحويل",
    value: "4.82%",
    change: "+2.4%",
    trend: "up" as const,
    icon: "conversion_path",
    iconClass: "bg-primary-container/20 text-primary-container",
  },
] as const;

export const REVENUE_CHART = [
  { label: "أسبوع 1", height: "40%" },
  { label: "أسبوع 2", height: "75%" },
  { label: "أسبوع 3", height: "95%", active: true },
  { label: "أسبوع 4", height: "60%" },
  { label: "أسبوع 5", height: "82%" },
] as const;

export const INVENTORY_ITEMS = [
  {
    id: "watch",
    name: "ساعة كلاسيكية - ذهب",
    stock: 85,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBNlMxfGE86-ODu-gGQQipRxPxz2feT9tqjXzbOsgrYPE_xmhJJXdxdz0PNn9GsB-sr4ZZtdJuIGk2qB-Pqj_tOjb_d1zFBKgPFx3wg5FJCP-348tjN7rOTlAmRj7pkcEM0S8fjKdlWf7cnVLfd4XVBOo7ilbrbkJ3w7hE9jj1gDy2SMTus4fm96t6k-IAnEWxlFjo2j4FOJIPO3kF8WOWLgK3T3LW27T4x6jx3P9KFfGfJF5zY5Sa2g05YRH_gPOfy-xgU2weuUAE",
  },
  {
    id: "bag",
    name: "حقيبة رحالة - جلد",
    stock: 22,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDsOjg8nj-yTcBU_QD656Cppo1IT_6tauQ0doHOEoABLGA6509wRDPzUgFGoKGXbHcAhd61ysh916X7i3wwdigwY9SudeO7mFuKr2-LzvCye8F9asbzA2dFXJ_ipNmsUEU_k5CAgdzKSz96y6uzPNXeFgM_E8C-BPfHfFf6QvphspVBAbHNXCL4ZhDv9EK13rDPdoe8bsRrJY4lTvjv26BYI8k2owcLulXlaSJ7fhgcoLTxRVpfEjRbavfFICKNv8nY0Im8Uy1Np8g",
  },
  {
    id: "headphones",
    name: 'سماعات "ترف" برو',
    stock: 48,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBh9C89l3y8-RbcJne-ol9psgm04gGXKgazG6JZENnS4CVFMmt8wpWNPoylIyNYEtwTB4fxfFBvsHsq5YuX5eZyBxzjxCPYXJPPfjQa0IceyuCQFb3EAuraPpRSenb7YNHFFqTzQVYA8oHLqIBT-nXCaGndN7FeV6b4yBiFaoA1aXBczXf-5a_9OUY5vDF-Cvfr3SNXjI5rjlvMDKbegLw6uBR5pUK-6otYgWnigC2BaqzW0yZFWoIsjgQK7TpXcuolyqk8tsaQ9g0",
  },
] as const;

export const ADMIN_ORDERS = [
  {
    id: "TF-9241",
    customer: "سعد محمد",
    initials: "س. م",
    initialsClass: "",
    date: "اليوم، 10:45 ص",
    total: "3,450.00 ر.س",
    status: "مكتمل" as const,
    statusClass: "bg-secondary/10 text-secondary-light border-secondary/20",
  },
  {
    id: "TF-9240",
    customer: "فهد راشد",
    initials: "ف. ر",
    initialsClass: "text-primary",
    date: "أمس، 08:20 م",
    total: "12,800.00 ر.س",
    status: "قيد المعالجة" as const,
    statusClass: "bg-primary/10 text-primary border-primary/20",
  },
  {
    id: "TF-9239",
    customer: "نورة العبدالله",
    initials: "ن. ع",
    initialsClass: "",
    date: "أمس، 02:15 م",
    total: "750.00 ر.س",
    status: "ملغي" as const,
    statusClass: "bg-error/10 text-error border-error/20",
  },
] as const;

export const MOBILE_ACCOUNT_NAV = [
  { id: "dashboard", label: "الرئيسية", icon: "dashboard", href: "/account" },
  { id: "orders", label: "طلباتي", icon: "package", href: "/account/orders" },
  { id: "favorites", label: "المفضلة", icon: "favorite", href: "/account/favorites" },
  { id: "profile", label: "حسابي", icon: "person", href: "/account/settings" },
] as const;
