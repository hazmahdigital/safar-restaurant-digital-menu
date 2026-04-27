import { useEffect, useMemo, useState } from "react";
import { MenuItemCard } from "./MenuItemCard";

export function MenuSection({ category, language, onAddToOrder }) {
  const isArabic = language === "ar";
  const isPaginatedPastries = category.id === "pastries";
  const itemsPerPage = isPaginatedPastries ? 10 : category.items.length || 1;
  const totalPages = Math.max(1, Math.ceil(category.items.length / itemsPerPage));
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [category.id, category.items.length]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const visibleItems = useMemo(() => {
    if (!isPaginatedPastries) {
      return category.items;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    return category.items.slice(startIndex, startIndex + itemsPerPage);
  }, [category.items, currentPage, isPaginatedPastries, itemsPerPage]);

  return (
    <section id={category.id} className="animate-fade-up scroll-mt-40 space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div className="flex items-center gap-4">
          <img
            src={category.image}
            alt={category.name[language]}
            loading="lazy"
            decoding="async"
            className="h-16 w-16 rounded-2xl object-cover shadow-card ring-1 ring-black/5 dark:ring-white/10"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
              {isArabic ? "القسم" : "Category"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-stone-950 sm:text-3xl dark:text-white">
              {category.name[language]}
            </h2>
          </div>
        </div>
        <p className="shrink-0 text-sm text-stone-500 dark:text-stone-300">
          {category.items.length} {isArabic ? "أصناف" : "items"}
        </p>
      </div>

      {Array.isArray(category.notes) && category.notes.length ? (
        <div className="flex flex-wrap gap-2">
          {category.notes.map((note) => (
            <span
              key={note.ar}
              className="rounded-full border border-[#ddc7a7] bg-[#fffaf2] px-4 py-2 text-sm text-stone-700 dark:border-white/10 dark:bg-[#211813] dark:text-stone-200"
            >
              {note[language]}
            </span>
          ))}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            category={category}
            index={isPaginatedPastries ? (currentPage - 1) * itemsPerPage + index : index}
            language={language}
            onAddToOrder={onAddToOrder}
          />
        ))}
      </div>

      {isPaginatedPastries && totalPages > 1 ? (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {Array.from({ length: totalPages }, (_, pageIndex) => {
            const pageNumber = pageIndex + 1;
            const isActive = pageNumber === currentPage;

            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setCurrentPage(pageNumber)}
                className={`min-h-11 min-w-11 rounded-full border px-4 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-stone-950 shadow-lg shadow-[var(--brand-accent)]/30"
                    : "border-stone-200 bg-white/85 text-stone-700 hover:border-[var(--brand-accent)] hover:text-stone-950 dark:border-white/10 dark:bg-white/5 dark:text-stone-200 dark:hover:border-[var(--brand-accent)] dark:hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
