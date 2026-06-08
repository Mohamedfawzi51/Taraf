import type { Product, RelatedProduct } from "@frontend/types";

const PRODUCT_IMAGES = {
  main: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-kdth53WvmWdD11On9d3oml5u3cIebgRF6saxkeWyU1z29-3g6exjHiKwFXJlnG92mBtSL8gb5QYBu5kLuas-qEsic2JMEWJ5Ed9EsGtU5CZRQeLz-2qkvrjgFwTCZU9svjGc0RCzoyGayxsR9rsG9owVc8BagW4C6-z1WPVewnDlY-3YKhJUkUaBDmtLjC-7dmn5tPb5AXqr0NAqA6BDdgj-qEiqrZZuySLaeg73iqZ9sDVDmlyEb6vZIivlcTixRP0u1-EXaZU",
  thumb1: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY_2pn7YIxdKX4zPjhpKSJOMBAltN8o9ZX6neDwJzVcqlZS4PJe33kqnrgPuyX54e59lNdqtheIu1ldo3a0Fh6Sgf7prqrFz_vl1QaKtLL4_IpvZJBmDo3F6JW04tEni_3bbCNSKN47VR8TedhkZBAxjd9jyBIUZjtRMoF8C4wqptc99Gp9gckgooAzi9EZ1ywwyzbB70oRkixC9uk2nRb7_pWv2zUt8pTFc8VHcsI3TjGmC-MHEErNwXeY0pIsgGU-CVYiC2FnKI",
  thumb2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ6nFlMc-lWYb0V_kxK0wQyv4J-kNrjQXSMq1WIhEel6iJnmLr5g2oQq_JdTDmPGSbY4j2qJN8fPmT16Tw59CGOV8TiLcZY2MebSEpTKcXDgPq9pEau9WRA_D7TusoiC-x1Qk8oe1rZ6abPeU3ZykBqdRaoJ0TVIm-EVdakF2Ib2ohtqsblD2z0m8-kFn2TeRx96S81gF-tlT_wxBghmIncFqf7Ij8UbmVEU1djsBw2NhENDkT3UH7VuZY3AzP93RUoaJPzlfpA_U",
  thumb3: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7Ckae9lkDtyrtBjEtRaCJDPPsZ-Cz_XtvKGfxO-u9mTCkr9aa4tXBh3t9UyM_DB1w1lJw_3U2DMGRe2bWn1TJpLj760dFg5zT3sKEbYxWgq1hwpLIy0upZDR65VcTN9vGYeloU9YppH8mGrKoNXGRSYxWkwwJwhKERMRwKf3PcWG0vQBwOtqC-SlWMxrPVTxt4gahcYYfYFEehmyoRBrXIMZ4_iNE5JQj43UOaPxcnrNC0mNUXpvT93gvbznwuzR6I-Pl8jRO6Wg",
  thumb4: "https://lh3.googleusercontent.com/aida-public/AB6AXuDND6cemolPxs-e2BOX9HCuJGMkHYsGh1DogTurkvJfm-D5SesWgitm4WqAxWhk3rTcIYrJVh3Sdqmlsz7cxoAHd6ZCDS42Ry4ck6XmIXqA9DuWcqLRtq9IKNfnaC2tFOQ8_WfWDhfm44P5HYDuZ_97HHf7gy-2Ykm31ZH00m1ep0rBGsj_-ZHKQowf3BlVEHbC1bj-OJogwBclI5_y2L0zxuofjifiJF6Cpz1x-2r2JqjhVq6X9Em3PqMuJAN1lI3dRFXuh8F3B4s",
  silver: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjaP48wewHmwPVSnraTakvdFoThhnER9O9p0fOPfBXGx9P5WxXOg2M5ffGeZviUbX2o1_fkwMk6o79exYb1QVF7Kp7IYRE_idCzsld_Fx3vytUu6gEWVvAQrs1IyUXZaNhleBrqHICoqN7aN78sa1PkDS_ziQhnG-dblJAVDDM9BmjWCZkk7abyfxYVVZncWWthFj3oR6MVkaIJP9tC3oAmEI7aCfn1X54AjrBUaSrsK7l4si6473ZAH713VB9GGAmEqNdSG_uzDE",
  sports: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQbttkjkYNqLGq86_iwuoo9zPzThzHZA9jY6l---kJIbaEq0Z7yfFk1wBn9czJ3Z5czTexP4uLm0t76NiRcbt9UCD-V3X5dSVGNnsB66APRf87Pnhm5teQGe9blLStowo0smcyJ1i6rL7oJQHKMYbCzpKKRLgPNiGTd2LhrAdqQD5qvkX4uwLVKWzkxx7dr8AlXJCCVUvxbOyGlRjb5LzHaBWMhqRhZTTvefOJRmZHEDohneCtiUrDK7ye7vQsw__RaC6vc6fQnaA",
  diamond: "https://lh3.googleusercontent.com/aida-public/AB6AXuAO2QPdRDSilQnaaVuE3ePBGlWDTP-1qmLXDw0THC17LvSdlp3KskfZSuqi3r0_Tcprm8RG5gcO4t3M7dSJdaf7Clkffj4h44ZpchuXDZHMjlFboGhUn6bvkD-lheUPSLVb5JG8Lbn40kCtexHq8HipQfdTdINAJPP5Q1xD8xTNbQOdJoJgbVejG_szHI9mUJhUc96Jc2_jjbvZqBDT38E4BRocBF8-LQdVnS-EF-qZvwiUvmfMrFInEq0CmUlaO8QAVRXVc_5OETY",
  heritage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4XfQx3yMqiixkulvZ-_gIFBg0HE9GsMq9lAHdyNxDq9L68WQvF7SfIUKqMF-TUarbakCNU7sxD_MyH22BUaoiyWN9h64ZCLjKzbbOksWfX50lRhU-HnAA8fflZ-clq1Ky3aGicT6QjYBQmawt-1a-KIh7QiSdRtzNhkCFxzX6MwJiCJprk-kcR_hEsE9fHUc_gaq2w24UqadjfLFBDl6rao5ehZD-jxlvSd1ZfAHkLLOzLy7_qpCBccnWglkmpbSRSJGWhZhu-5w",
  nebula: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-UYjNQRam03Bo_MRq5kzhxHM3rLi9obs2-O6S5qhQTV6zB0UcL8mJgsmXIqTfXZWWQDT_wCcjZUPaUwKSlqvjajCcooEUsmkaQ1zrV0FddT8Oz8OkwBQ6fR5bSfDxW0wOo019tRcLuNfCv_HjYEFZLtC7xz6uNmScVKCBjPxEYvv05l_HcXFt-eVi9qH5uyntRevv3nxK_QY8Sk_ywxT6-6SHT2HdPOGXkaMO95aUMGOR1wGa3LyZbSucwGZCpcL7OS0_awdy9bc",
  perfume: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeXUWH-rIFyNd6Yzhe3Yvm-0xFIazAfNftf05YQIDChU3m1gDWWYNX1K5CRh6z2gW4qAo22VGgqF73VKElY3GYL4uniMYDrqU-28g9joKxsazNcWUR50tz6tOidmmp6ay17-VUumSpLrOrCyDRVRS_JXw5hMxgnATtxay87n113JsAJj85mn6H7ajaT7lfqnStTS3nIFFRE9jqcooartYZToz2n5E5BkZB_nGOxvBTGOVjvGM6W9I6_zR2YvEa4I0Ro-MxCNv9OSc",
  layaliBag: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZo8G7bu3bElngxReSvW8Wolfo1GrvvhnnWvzDJRq4PRqTdhiAUKboRErN4NxDkUUNoLpCw9rv1dprvy2e6utq5bJumY4sIprWtOpyNmidQY5JvZXuKHTbVsNKZUWgFifTKOkfTbcnxZIk4dTjVQFmUSkzA3TwQjcTEnPgY92-Bj7YSPVUQRliZxdsyc4YVhy2c1q_atf2bX9JE9m1A5PrSzijvoK35ABld1q05mGxHw10f6xXJ7a8kPdpap_EHCnULmK3CAJvEuA",
  turquoise: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0Bke9uA9vBXfv4FOwNkiII1mSv2Nb7uz8Ir0IMyhT4eZRKPW_LTgqoB97N3zlf7PieZ3P3jNwlkYeFaD3OBgWsL9xvxnvgRfmp4rW9xnxgNZ-s2UB-_PZqlqc_QDIfGrDcoqDcodyD7W_l6KXMrZZVFjZ0gtZcND1gF4CNW-dTsyk1daygyrkHBT__oSE4b5-ixPzxYtPTN0sz98urrlt36BgVEQY5jVIrbWczgah0l7wg4sr7fGFU6M-l8speieF97I2C3-8ges",
  sparkleShoes: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5gs1VgHIvZw2Fz1l5bzNNA_9lr7FOFz831wHUkE7dnMEdJXxwhPIEWQ5Z6OBuBkmM304joiZPEKfScvsV6Hx3S6iAKyP0jjCiADIxDYyuje8XILL6MM1IJ_2iauFc40fZvtlBCniltV8lgMkR4XARjqkWFKxNlWLP9LfALir01R9BHzJcLH8ihT5nmyb5IVibaZLGOq_F6y0X0tZWrzNLEl4yjMxuL9EO6DW1KtOKUT1Q0nEwsqjjgbeZusWEKPaR9_P-octwAN0",
  noorCare: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGI3ZdwFnjpMhNZ9lLIjvg76_hTTW6FlheW7Yte4jy6WBJEmA-OlS7WIG2Cdd304GJGnpa7RP0Wg04aZmBKtey8wtobBpxSmu2YeN7AINBZ_YLcp9fiDaZAdKrSJk9KPoT_BPlLd2DG_EJDsGllqKjozKh8G3EL1Gzwv8KfoKdrXFJbGvs6j9KH2m03940nccMFCzvdTtK7fpv5mnwYyIPHawE3fhNbrUIjxbmdb0m4hRyZ7EXRpLLfUkS2BnkccqSDrNIuq_Angw",
} as const;

const emptyProductFields = {
  colors: [{ id: "gold", className: "gold-gradient" }],
  specs: [] as Product["specs"],
  reviews: [] as Product["reviews"],
  averageRating: 4.8,
  relatedSlugs: ["royal-edition"],
};

export const PRODUCTS: Product[] = [
  {
    slug: "nebula-gold",
    collection: "مجموعة السديم",
    name: 'ساعة "السديم" المذهبة',
    price: "٤,٥٠٠ ر.س",
    priceAmount: 4500,
    description:
      "ساعة فاخرة مرصعة بألماس طبيعي، تجمع بين الحرفية السويسرية والتصميم العربي المعاصر.",
    listDescription: "إصدار محدود مرصع بالألماس الطبيعي",
    category: "watches",
    brand: "taraf-collection",
    listBadge: { label: "جديد", variant: "secondary" },
    images: [{ src: PRODUCT_IMAGES.nebula, alt: "ساعة السديم المذهبة" }],
    createdAt: 10,
    ...emptyProductFields,
  },
  {
    slug: "taraf-perfume",
    collection: "مجموعة العطور",
    name: 'عطر "ترف" الخاص',
    price: "١,٢٠٠ ر.س",
    priceAmount: 1200,
    description:
      "مزيج فاخر من العود المعتق والزعفران الملكي، يعكس أناقة وترف العلامة.",
    listDescription: "مزيج من العود المعتق والزعفران الملكي",
    category: "perfumes",
    brand: "orad",
    listBadge: { label: "فاخر", variant: "primary" },
    images: [{ src: PRODUCT_IMAGES.perfume, alt: "عطر ترف الخاص" }],
    createdAt: 9,
    ...emptyProductFields,
  },
  {
    slug: "layali-bag",
    collection: "مجموعة ليالي",
    name: 'حقيبة "ليالي" الجلدية',
    price: "٨,٩٠٠ ر.س",
    priceAmount: 8900,
    description: "حقيبة يد من جلد النعام الفاخر مع لمسات ذهبية وتصميم عصري.",
    listDescription: "جلد نعام فاخر مع لمسات ذهبية",
    category: "bags",
    brand: "unique-diamond",
    images: [{ src: PRODUCT_IMAGES.layaliBag, alt: "حقيبة ليالي الجلدية" }],
    createdAt: 8,
    ...emptyProductFields,
  },
  {
    slug: "turquoise-necklace",
    collection: "مجموعة الفيروز",
    name: 'عقد "الفيروز" المرصع',
    price: "١٢,٥٠٠ ر.س",
    priceAmount: 12500,
    description:
      "عقد فاخر مرصع بألماس نقي وأحجار فيروز نادرة، قطعة استثنائية للمناسبات.",
    listDescription: "ألماس نقي مع أحجار الفيروز النادرة",
    category: "accessories",
    brand: "unique-diamond",
    listBadge: { label: "مميز", variant: "secondary" },
    images: [{ src: PRODUCT_IMAGES.turquoise, alt: "عقد الفيروز المرصع" }],
    createdAt: 7,
    ...emptyProductFields,
  },
  {
    slug: "sparkle-shoes",
    collection: "مجموعة المساء",
    name: 'حذاء "البريق" المسائي',
    price: "٣,٢٠٠ ر.س",
    priceAmount: 3200,
    description: "حذاء مسائي من جلد لامع بتصميم كلاسيكي بلمسة عصرية.",
    listDescription: "تصميم كلاسيكي بلمسة عصرية",
    category: "accessories",
    brand: "taraf-collection",
    images: [{ src: PRODUCT_IMAGES.sparkleShoes, alt: "حذاء البريق المسائي" }],
    createdAt: 6,
    ...emptyProductFields,
  },
  {
    slug: "noor-skincare",
    collection: "مجموعة النور",
    name: 'مجموعة "النور" للعناية',
    price: "٧٥٠ ر.س",
    priceAmount: 750,
    description: "مجموعة عناية فاخرة بمستخلصات نادرة من الطبيعة.",
    listDescription: "مستخلصات نادرة من الطبيعة",
    category: "perfumes",
    brand: "orad",
    listBadge: { label: "حصري", variant: "primary" },
    images: [{ src: PRODUCT_IMAGES.noorCare, alt: "مجموعة النور للعناية" }],
    createdAt: 5,
    ...emptyProductFields,
  },
  {
    slug: "royal-edition",
    collection: "مجموعة كلاسيك",
    name: "ترف: الإصدار الملكي",
    badge: "إصدار محدود",
    price: "٤,٢٠٠ ر.س",
    priceAmount: 4200,
    originalPrice: "٥,٥٠٠ ر.س",
    discount: "-٢٥٪",
    description:
      "نقدم لكم قمة الحرفية الرقمية مع الإصدار الملكي من 'ترف'. صممت هذه القطعة بعناية فائقة لتجمع بين التراث العربي العريق والتصميم الحديث المتطور.",
    listDescription: "حركة أوتوماتيكية سويسرية مطلية بالذهب",
    category: "watches",
    brand: "taraf-collection",
    listBadge: { label: "جديد", variant: "secondary" },
    images: [
      { src: PRODUCT_IMAGES.main, alt: "ساعة ترف الإصدار الملكي" },
      { src: PRODUCT_IMAGES.thumb1, alt: "تفاصيل قرص الساعة الذهبية" },
      { src: PRODUCT_IMAGES.thumb2, alt: "منظر جانبي للساعة" },
      { src: PRODUCT_IMAGES.thumb3, alt: "سوار جلد فاخر" },
      { src: PRODUCT_IMAGES.thumb4, alt: "علبة التغليف الفاخرة" },
    ],
    colors: [
      { id: "gold", className: "gold-gradient" },
      { id: "silver", className: "bg-slate-400" },
      { id: "black", className: "bg-zinc-800" },
    ],
    specs: [
      { label: "الهيكل", value: "فولاذ مقاوم للصدأ 316L مطل بالذهب" },
      { label: "المحرك", value: "حركة أوتوماتيكية سويسرية الصنع" },
      { label: "المقاومة", value: "مقاومة للماء حتى عمق ١٠٠ متر" },
      { label: "الزجاج", value: "ياقوت كريستالي مضاد للانعكاس" },
      { label: "القطر", value: "٤٢ ملم مع سماكة ١١ ملم" },
      { label: "السوار", value: "جلد طبيعي فاخر مع مشبك ذهبي" },
    ],
    reviews: [
      {
        id: "1",
        author: "ناصر القحطاني",
        date: "قبل أسبوع",
        rating: 5,
        content:
          "جودة استثنائية وتصميم ينبض بالفخامة. ترف دائمًا ما تبهرنا بالدقة في التفاصيل.",
      },
      {
        id: "2",
        author: "سارة الحربي",
        date: "قبل شهر",
        rating: 5,
        content:
          "هدية رائعة وتغليف في غاية الرقي. الساعة أجمل بكثير على الواقع.",
      },
    ],
    averageRating: 4.9,
    relatedSlugs: [
      "silver-edition",
      "sports-chrono",
      "diamond-collection",
      "heritage-edition",
    ],
    createdAt: 4,
  },
  {
    slug: "silver-edition",
    collection: "مجموعة كلاسيك",
    name: "ترف: الإصدار الفضي",
    price: "٣,٨٥٠ ر.س",
    priceAmount: 3850,
    description: "ساعة فاخرة بقرص أبيض نظيف وسوار جلد أسود.",
    listDescription: "أناقة كلاسيكية بروح عصرية",
    category: "watches",
    brand: "taraf-collection",
    images: [{ src: PRODUCT_IMAGES.silver, alt: "ترف الإصدار الفضي" }],
    createdAt: 3,
    ...emptyProductFields,
  },
  {
    slug: "sports-chrono",
    collection: "مجموعة رياضية",
    name: "ترف: الكرونوغراف الرياضي",
    price: "٤,٦٠٠ ر.س",
    priceAmount: 4600,
    description: "ساعة رياضية فاخرة بسوار مطاطي متين وتصميم جريء.",
    listDescription: "تصميم رياضي فاخر للمغامرين",
    category: "watches",
    brand: "taraf-collection",
    images: [{ src: PRODUCT_IMAGES.sports, alt: "ترف الكرونوغراف الرياضي" }],
    createdAt: 2,
    ...emptyProductFields,
  },
  {
    slug: "diamond-collection",
    collection: "مجموعة الماس",
    name: "ترف: مجموعة الماس",
    price: "٧,٢٠٠ ر.س",
    priceAmount: 7200,
    description: "ساعة نسائية مرصعة بالماس بتصميم أنيق.",
    listDescription: "مرصعة بالماس للمناسبات الخاصة",
    category: "watches",
    brand: "unique-diamond",
    listBadge: { label: "مميز", variant: "secondary" },
    images: [{ src: PRODUCT_IMAGES.diamond, alt: "ترف مجموعة الماس" }],
    createdAt: 1,
    ...emptyProductFields,
  },
  {
    slug: "heritage-edition",
    collection: "مجموعة تراثية",
    name: "ترف: الإصدار التراثي",
    price: "٣,٤٠٠ ر.س",
    priceAmount: 3400,
    description: "ساعة جيب كلاسية بنقوش تفصيلية.",
    listDescription: "تصميم تراثي بلمسة حديثة",
    category: "watches",
    brand: "taraf-collection",
    images: [{ src: PRODUCT_IMAGES.heritage, alt: "ترف الإصدار التراثي" }],
    createdAt: 0,
    ...emptyProductFields,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}

export function getRelatedProducts(product: Product): RelatedProduct[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      price: p.price,
      image: p.images[0].src,
      imageAlt: p.images[0].alt,
    }));
}

export function getProductPath(slug: string) {
  return `/products/${slug}`;
}
