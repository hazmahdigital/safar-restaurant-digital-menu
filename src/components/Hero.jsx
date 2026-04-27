export function Hero({ info, language }) {
  const isArabic = language === "ar";

  return (
    <section className="bakery-hero menu-surface animate-fade-up relative overflow-hidden rounded-[2.25rem] p-6 md:p-8 lg:p-10">
      <div className="hero-pattern absolute inset-0 opacity-70" />
      <div className="bakery-flour absolute -left-10 top-8 h-40 w-40 rounded-full" />
      <div className="bakery-flour absolute bottom-0 right-6 h-56 w-56 rounded-full" />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative">
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl lg:text-[4.5rem] dark:text-white">
            {info.name[language]}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700 dark:text-stone-200">
            {info.tagline[language]}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-500 dark:text-stone-400">
            {info.description[language]}
          </p>

          {info.highlights[language].length ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {info.highlights[language].map((highlight) => (
                <span
                  key={highlight}
                  className="highlight-chip rounded-full border px-4 py-2 text-sm text-stone-700 shadow-sm dark:text-stone-200"
                >
                  {highlight}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="bakery-stat-card rounded-[1.75rem] px-5 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--brand-accent)]">
                {isArabic ? "أجواء سفر" : "Safar Mood"}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-stone-950 dark:text-white">
                {isArabic ? "وصفات بطابع منزلي" : "Homestyle bakery recipes"}
              </p>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                {isArabic
                  ? "تجربة دافئة تجمع بين المعجنات والمشروبات والوجبات السريعة بهوية واضحة."
                  : "A warm menu experience that brings pastries, drinks, and quick bites under one clear identity."}
              </p>
            </div>
            <div className="bakery-stat-card rounded-[1.75rem] px-5 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--brand-accent)]">
                {isArabic ? "تجربة المنيو" : "Menu Experience"}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-stone-950 dark:text-white">
                {isArabic ? "سريع وواضح على الجوال" : "Fast and clear on mobile"}
              </p>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                {isArabic
                  ? "تصنيفات مرتبة وصور واضحة وسلة طلب جاهزة للإرسال عبر واتساب."
                  : "Organized sections, clear photography, and a cart ready to send through WhatsApp."}
              </p>
            </div>
          </div>
        </div>

        <div className="hero-showcase relative overflow-hidden rounded-[2rem] p-5 shadow-card">
          <div className="bakery-window relative overflow-hidden rounded-[1.7rem] p-4 md:p-5">
            <div className="overflow-hidden rounded-[1.4rem]">
              <img
                src={info.featured.image}
                alt={info.featured.name[language]}
                className="h-[320px] w-full object-cover"
              />
            </div>
            <div className="bakery-label-card relative -mt-12 mx-3 rounded-[1.6rem] px-5 py-5 md:mx-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
                {isArabic ? "اختيار سفر" : "Safar Pick"}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-stone-950 dark:text-white">
                {info.featured.name[language]}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-300">
                {info.featured.description[language]}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="bakery-price-tag rounded-full px-4 py-2 text-lg font-bold">
                  SAR {info.featured.price}
                </span>
                <span className="rounded-full border border-[#d6c2a7] bg-white px-4 py-2 text-sm font-medium text-stone-700 dark:border-white/10 dark:bg-[#211812] dark:text-stone-100">
                  {isArabic ? "مخبوز يوميًا" : "Baked daily"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
