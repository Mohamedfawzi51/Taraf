import type { CartItem } from "@frontend/types";

export const CART_IMAGES = {
  auroraSneaker:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpipdTzcEYy5YTCn-1z2x-I4q_adlaZwHpQ2NRoBlNkQrr7HiWAofT-E2KJuKuYpLoSJsqrQYdJTXhN3ey0op_bF6MRiKS23wKDrhHMiqTgEdyYGdzvcNmSUgs5UVEN4Q5-kRk60zAWMKut-oKtyJ0t2GpeFr90067IFhy2KdICnvJLA5BgIuV4LxlA4sYzADdwQQ8oReKa629AScDN5V3mHO2sC59DF1OXA8P_E8lwZWoHAcxSMM0Y3bCiPBgJw5ybUwWGWsbYKk",
  starWatch:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBvWcevxwwyBSQhLC8F-BwL4MdKLtZ8KktIVGUtcdTonBsIt4G0Ss6sYMDlVUvfA95Y5pHpw7j0UrTToTx7s5ECRQERqa4yIigypnB00Tn0c0T5E21MUsig-dn9fQJ6VLhWeWeb1Ie1sojyS_RJ1OUaFzpjxM4_khRt3fmOot4lGlLVF9MJjGdiSz-PGs-9SNQ6lOXgct96eeDZy7RHSbqS3IsyPnZGeOFBpn4mTty8xtFjqXrSdc3NGhaIaPZ44OPMTi-PohB2rvo",
  tarafPerfume:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCSt19qcfkNlAJLxtKtaSFd_YHgXVqoJEot_eZJOjLFnWmAdeR6wuxs14oQHs-D7xi-oKiVXilpHAO-6eN8Oj4XQfnMaZuGFbdjn1cE3JfYYNheOTneByFgoKmR4nFc3PjejyZ3Em7HXPAABeRSfAKiGdzesNp1JS37-DMrj3ZuAO3e3V2weNAE3ZpP30ykVM4Xx6hqvhl0rc18UM9kja_AQYyfLAkxb0va1zpBnGZjWuYIc03ck3_sSW341r8tJ7sSgOtP3pNPpj4",
} as const;

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: "aurora-sneaker",
    name: 'حذاء "أورورا" الرياضي',
    description: "إصدار محدود • جلد طبيعي",
    price: 1250,
    image: CART_IMAGES.auroraSneaker,
    imageAlt: "حذاء أورورا الرياضي الفاخر",
    quantity: 1,
  },
  {
    id: "star-watch",
    name: 'ساعة "نجم" الكلاسيكية',
    description: "لون أسود مطفي • زجاج ياقوتي",
    price: 3800,
    image: CART_IMAGES.starWatch,
    imageAlt: "ساعة نجم الكلاسيكية",
    quantity: 1,
  },
  {
    id: "taraf-perfume",
    name: 'عطر "ترف" المركز',
    description: "١٠٠ مل • خشب الصندل والعود",
    price: 950,
    image: CART_IMAGES.tarafPerfume,
    imageAlt: "عطر ترف المركز",
    quantity: 1,
  },
];

export const VAT_RATE = 0.15;
