import type { BentoItem, CollectionCard, FeatureItem } from "@frontend/types";

export const IMAGES = {
  hero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuClIe2fYpiDtZ7M8sHKOT2u8RXzy4s4vYSn4Q7rOF48ewZ9Dq8PbwUnsZ5qolOxhIsTUrMJZKjqMozlFKxPxoP-C__W_0eKUEPeeP7WlT_s0pktG56d8ClUV_rjiLHaxPhtr3Trhn2ybO_StY4E8O-ZQuor4y2jVY65tnZHjaf384iPmyuC4-JItESwEuNunqS2iyJKv6oZLuiLiOTJcQ2IofZD75_jzsCQ3XMUyygu7qQX9lGfGxDHPBSQXYQJIYToxJJETkKIsAw",
  bento: {
    feature:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoWT0-N-RBhTmGsxZlvJ0rItK6ciVAooYnd01RJ7A8eydByjJGeDswo-YGrnT8Uu7pymlzjyMSd_4mSGMesLbYcLJ9IPzyj_XeLG3bOQbjrCIh1SiTHJTTpjtwywAuPB_-WJB5YC4nuOa9vpa22ZKLk51zHoo6Ark1Uq-stXFFPkeTdtbNP4VR4GJtoFA85i0ae2tD6bVsFlrDFt_GRNxA4aKJiqFB7zawvyiNjh5MeixeMthhVE8B8w2OhSimDC2QSoHNxErDpDE",
    watches:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAibwVO0idsaGmBUaQo9bBeAzMWndZ_EXt9khy8I9ywA-zne8AW0lvLjTnFTymvRkM0zo4HOW9vuItrFWZMzdIittzs-w5G_tQAyH1tisGROkw90u7PEltr0rEVsTJWZHTGfTd52vh5dFII61YQEIjr-UXFKjkGo48H9_fCugEojiZgWI5iJNQYu-uyd4oJP7X9A5YuJUCo86URWg7jhFpXUIEAZY9hfaD-fGT9kKPgBqLwmYsFRQbGqEafn5PvQB52kFwmhPIoJRc",
    bags: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFc6NcyCYuWWd7fARaYpQNDt68t5jI9x6JsF3p8wbTv3D3OxFA1kogv4ggzsxLkJhW23Gqey2v2vwswRCGT9_gljzMaLcUEn42gmCYWQbM8F0FRUOdSfHUrZfRuJxAsZ5GoSPMSWJ-aRU_yblLp9T7K2fNQbEqlEDnE-ICOhsSsUOsZqTHuRGAukwBuShuspHnhYIfQpa45V5wxidQXUZSr1BfoQQpuGQqLWBvFiSFfLFahg3LpCMel71rjqUSWPg9sX9YqGwdu_U",
    sunglasses:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4Fx6XeW0iiIHXuNfnMVTcMT5mXvv0QTuTEeyFkiR1YxjivvmqWVabrsRlcSV3pME8VHgX5quENAh3lYiKjYwflTJuynZLyzBYO0LdiAzAHAp5s-BKjV5CDtUgvTLwtH55c1qOFGH5poEVVZ8pTIUQHo5bgm2nyEq3W9mIK44YvqFW54muIHhxpx8quzuMxUSSOedqB_HKniAzFGBJzMbC_E7_KCCHQuzKS_Pu6wH7DXKgY6ItGgGNIkxeQ1qj20Gak85WL0Y4tPs",
  },
  collections: {
    business:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB4edgVW_856EiGju7cLmTbTVZz27vcYpk70K8YDJ0npGrurHSXCP2uSMwnXoXz_wJiQ3_hAOq3MMLKh7KHmIz9AZjDJ69bkf0FZzvSpCNq7JXPynaHGfWHCWxb8iM0A5mpfC1YSmTS4RiMYo4gD_Igy3IIQrBaYV3wYziO_K-Q5OLWTWfzAfyjHEOo6-1xQCn21eLEot8VLj4FBIxkn04qhM5LHZYMyVrpO-KJbWXHayws15vzlou5k3MJAxGB5T0ScG3nQiD3bcI",
    evening:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDd9-iOThHgRb8ZAhSZueFswkMoO7_KHKc5-qvAQgvnHdPOMQ8JHoWcZSM7K8qx-tZapEDUH38OGvpTd-iQTPYUcFHM_NJoS_rFNx4TBLid5NKChQV2tOXxtXMJGvwb6_OD42sPYrSagZgOSAjWDZtievFnIoNnnqxfLlcOdD5BcjOrV7JKuZ-m5XRPoAVDlWfftN14vZIuqTVkc2Hb2S2ozqR2dLTbItadkpnhVNjEEL8tRZgo5vMJDskuECKI1BOozJ-SrrN3awE",
    watches:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8OnOoDxSIpK-Xu8VAhYSHXuq2EEtZtcphZQpsMjam5ylqxy5dGZG1_jBxMn-aZ3fijEpxZNnX6hIvu99_7CHKCA6xNHXbnDvZ4d2SimlhM2755PbNRRkzP98NEug9Yk30Qkqd6f6RxyVF3ibKR_mOq3ogRHrMeXbV3EJKMcDc9_ae9zjV7bGBFeSEAoHSgULXdd5kEH89stVs5suQgb299wAjU4TAvMnCJb2H5SLWm1lj-m27fXZgmlzwqM6n0Qxv7w-8DkpxFi4",
  },
} as const;

export const BENTO_ITEMS: BentoItem[] = [
  {
    id: "gold-classic",
    slug: "royal-edition",
    title: 'أير كلاسيك "ذهب"',
    subtitle: "إصدار محدود",
    description:
      "تصميم فريد يجمع بين الراحة الفائقة واللمسات الذهبية الأصيلة.",
    image: IMAGES.bento.feature,
    imageAlt: "حذاء فاخر بإصدار محدود بتفاصيل ذهبية",
    span: "feature",
    cta: "تسوق الآن",
  },
  {
    id: "smart-accessories",
    slug: "royal-edition",
    title: "إكسسوارات ذكية",
    image: IMAGES.bento.watches,
    imageAlt: "ساعة ذكية فاخرة بإطار ذهبي",
    span: "wide",
    cta: "استكشف المجموعة ←",
  },
  {
    id: "handbags",
    title: "حقائب يدوية",
    image: IMAGES.bento.bags,
    imageAlt: "حقيبة يد جلدية فاخرة",
    span: "small",
  },
  {
    id: "sunglasses",
    title: "نظارات فاخرة",
    image: IMAGES.bento.sunglasses,
    imageAlt: "نظارات شمسية مصممة",
    span: "small",
  },
];

export const COLLECTIONS: CollectionCard[] = [
  {
    id: "business",
    title: 'مجموعة "رائد الأعمال"',
    image: IMAGES.collections.business,
    imageAlt: "مساحة عمل فاخرة بأجهزة عالية الجودة",
  },
  {
    id: "evening",
    title: 'مجموعة "المناسبات"',
    image: IMAGES.collections.evening,
    imageAlt: "ملابس رسمية فاخرة للمناسبات",
  },
  {
    id: "precision",
    title: 'مجموعة "الدقة"',
    image: IMAGES.collections.watches,
    imageAlt: "آلية ساعة ميكانيكية فاخرة",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "shipping",
    icon: "local_shipping",
    title: "توصيل فائق السرعة",
    description:
      "نصلك أينما كنت في دول الخليج خلال 24 ساعة فقط بفضل شبكتنا اللوجستية المتطورة.",
    iconVariant: "secondary",
  },
  {
    id: "authenticity",
    icon: "verified",
    title: "ضمان الأصالة",
    description:
      "جميع منتجاتنا مضمونة 100% ومستوردة مباشرة من دور الأزياء العالمية المعتمدة.",
    iconVariant: "primary",
  },
  {
    id: "support",
    icon: "support_agent",
    title: "خدمة عملاء راقية",
    description:
      "فريق من خبراء الموضة متاحون لخدمتكم على مدار الساعة لضمان تجربة تسوق مثالية.",
    iconVariant: "neutral",
  },
];
