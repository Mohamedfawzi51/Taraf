import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-container-max flex-col items-center justify-center px-margin-mobile pt-32 text-center md:px-margin-desktop">
      <h1 className="mb-4 text-display-lg-mobile font-bold text-primary">
        المنتج غير موجود
      </h1>
      <p className="mb-8 text-on-surface-variant">
        عذراً، لم نتمكن من العثور على المنتج المطلوب.
      </p>
      <Link
        href="/collections"
        className="gold-gradient rounded-lg px-8 py-3 font-semibold text-on-primary transition-opacity hover:opacity-90"
      >
        تصفح المجموعات
      </Link>
    </main>
  );
}
