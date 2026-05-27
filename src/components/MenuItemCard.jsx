import { useEffect, useState } from "react";

export function MenuItemCard({ item, category, index, language, onAddToOrder }) {
  const isArabic = language === "ar";
  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const [selectedVariantId, setSelectedVariantId] = useState(
    hasVariants ? item.variants[0].id : "",
  );

  useEffect(() => {
    setSelectedVariantId(hasVariants ? item.variants[0].id : "");
  }, [hasVariants, item.id, item.variants]);

  const selectedVariant = hasVariants
    ? item.variants.find((variant) => variant.id === selectedVariantId) || item.variants[0]
    : null;
  const displayPrice = selectedVariant ? selectedVariant.price : item.price;
  const displayImage = hasVariants ? selectedVariant?.image || "" : item.image || "";

  return (
    <article
      className="menu-card group animate-card-in overflow-hidden rounded-[2rem]"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
        {displayImage ? (
          <img
            src={displayImage}
            alt={item.name[language]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-white" aria-hidden="true" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <span className="item-category-badge max-w-[68%] rounded-full px-3.5 py-1.5 text-xs font-semibold">
            {category.name[language]}
          </span>
          <span className="price-badge rounded-full px-3 py-1 text-sm font-bold text-stone-900">
            SAR {displayPrice}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5 md:p-6">
        <div>
          <h3 className="font-display text-[1.18rem] font-bold leading-8 text-stone-950 sm:text-[1.35rem] dark:text-white">
            {item.name[language]}
          </h3>
        </div>

        {hasVariants ? (
          <div className="space-y-2">
            <select
              value={selectedVariantId}
              onChange={(event) => setSelectedVariantId(event.target.value)}
              className="w-full rounded-2xl border border-[#ddc7a7] bg-[#fffaf2] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[var(--brand-accent)] dark:border-white/10 dark:bg-[#211813] dark:text-stone-100"
            >
              {item.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.name[language]} - SAR {variant.price}
                </option>
              ))}
            </select>
            {selectedVariant?.details ? (
              <p className="text-sm leading-6 text-stone-500 dark:text-stone-300">
                {selectedVariant.details[language]}
              </p>
            ) : null}
            {selectedVariant?.note ? (
              <p className="text-sm leading-6 text-stone-500 dark:text-stone-300">
                {selectedVariant.note[language]}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-col items-stretch gap-3 border-t border-[#ead9c0] pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone-400 dark:text-stone-500">
              {isArabic ? "السعر" : "Price"}
            </p>
            <p className="font-display text-2xl font-bold text-stone-950 dark:text-white">
              SAR {displayPrice}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
            onAddToOrder({
                ...item,
                id: selectedVariant ? `${item.id}-${selectedVariant.id}` : item.id,
                categoryImage: category.image,
                selectedVariant,
              })
            }
            className="brand-button w-full rounded-2xl px-5 py-3 text-sm font-semibold text-white transition duration-200 active:scale-[0.98] sm:w-auto"
          >
            {isArabic ? "أضف إلى الطلب" : "Add to order"}
          </button>
        </div>
      </div>
    </article>
  );
}
