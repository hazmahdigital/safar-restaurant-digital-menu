export function InfoStrip({ stats, language }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label.en} className="bakery-info-card rounded-[1.8rem] p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
            {stat.label[language]}
          </p>
          <p className="mt-3 font-display text-2xl font-bold text-stone-950 dark:text-white">
            {stat.value[language]}
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
            {language === "ar" ? "تفاصيل سريعة للضيف" : "Quick guest-facing detail"}
          </p>
        </div>
      ))}
    </section>
  );
}
