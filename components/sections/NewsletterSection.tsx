import { Button } from "@/components/ui/Button";

export function NewsletterSection() {
  return (
    <section className="bg-neutral px-margin-mobile py-section-gap md:px-margin-desktop">
      <div className="glass-card mx-auto max-w-4xl rounded-3xl border-primary/10 p-12 text-center">
        <h2 className="mb-6 text-display-lg-mobile font-bold text-on-background">
          كن أول من يعرف
        </h2>
        <p className="mb-10 text-on-surface-variant">
          اشترك في قائمتنا البريدية لتصلك أحدث المجموعات والعروض الحصرية
          للأعضاء فقط.
        </p>
        <form className="mx-auto flex max-w-md flex-col gap-4 md:flex-row">
          <input
            type="email"
            placeholder="بريدك الإلكتروني"
            className="flex-1 rounded-lg border-none bg-surface-container-high px-6 py-4 text-on-background placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:outline-none"
            aria-label="البريد الإلكتروني"
          />
          <Button type="submit" className="hover:scale-100">
            اشتراك
          </Button>
        </form>
      </div>
    </section>
  );
}
