export function BrandStorySection({ language }) {
  const isArabic = language === "ar";

  return (
    <section className="brand-story-grid animate-fade-up grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <article className="brand-story-panel overflow-hidden rounded-[2rem]">
        <div className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem]">
          <img
            src="/brand/about-header.jpg"
            alt={isArabic ? "صناعة المعجنات في سفر" : "Safar pastry making"}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="absolute inset-0 flex items-end p-6 md:p-8">
            <div className="max-w-xl text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--brand-accent)]">
                {isArabic ? "من نحن" : "About Safar"}
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
                {isArabic ? "حكاية مخبز يومي بطابع دافئ" : "A warm bakery story built around daily craft"}
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/85">
                {isArabic
                  ? "نصنع المعجنات والعصائر والوجبات السريعة بروح محلية، مع اهتمام بالتفاصيل وجودة التقديم وسهولة الطلب من الجوال."
                  : "We prepare pastries, juices, and quick bites with a local bakery spirit, careful presentation, and a mobile-friendly ordering experience."}
              </p>
            </div>
          </div>
        </div>
      </article>

      <div className="grid gap-5">
        <article className="brand-card overflow-hidden rounded-[2rem]">
          <div className="grid gap-0 md:grid-cols-[0.95fr_1.05fr]">
            <div className="min-h-[220px]">
              <img
                src="/brand/about-us.jpg.tmp.jpg"
                alt={isArabic ? "فريق سفر أثناء التحضير" : "Safar team at work"}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 md:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
                {isArabic ? "لمستنا" : "Our Touch"}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-stone-950 dark:text-white">
                {isArabic ? "تحضير يومي وهوية واضحة" : "Daily preparation with a clear identity"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-300">
                {isArabic
                  ? "نركز على المخبوزات الطازجة، الصور الواقعية، وتجربة منيو سهلة وواضحة للضيف داخل الفرع أو عبر رمز QR."
                  : "We focus on fresh baked items, real photography, and a menu experience that feels simple and clear for guests in-store or via QR."}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
