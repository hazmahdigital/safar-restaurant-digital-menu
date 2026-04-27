function CartItemRow({
  item,
  language,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const isArabic = language === "ar";

  return (
    <div className="cart-item-card rounded-[1.6rem] p-4">
      <div className="flex gap-3">
        <img
          src={item.image}
          alt={item.name[language]}
          loading="lazy"
          decoding="async"
          className="h-20 w-20 rounded-2xl object-cover ring-1 ring-black/5 dark:ring-white/10"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-bold text-stone-950 dark:text-white">
                {item.name[language]}
              </h3>
              {item.selectedVariant ? (
                <p className="mt-1 text-sm text-stone-500 dark:text-stone-300">
                  {item.selectedVariant.name[language]}
                </p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="rounded-full border border-[#dfc9aa] px-3 py-1 text-xs font-medium text-stone-600 transition hover:border-[#d62828] hover:text-[#d62828] dark:border-white/10 dark:text-stone-300 dark:hover:border-[#ff7e7e] dark:hover:text-[#ff9f9f]"
            >
              {isArabic ? "حذف" : "Remove"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-stone-400 dark:text-stone-500">
                {isArabic ? "السعر" : "Price"}
              </p>
              <p className="mt-1 text-base font-bold text-stone-900 dark:text-stone-100">
                SAR {item.price}
              </p>
            </div>

            <div className="quantity-stepper flex items-center gap-2 rounded-full p-1">
              <button
                type="button"
                onClick={() => onDecrease(item.id)}
                className="quantity-button flex h-9 w-9 items-center justify-center rounded-full text-lg font-semibold"
                aria-label={isArabic ? "تقليل الكمية" : "Decrease quantity"}
              >
                -
              </button>
              <span className="min-w-[2rem] text-center text-sm font-semibold text-stone-900 dark:text-stone-100">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onIncrease(item.id)}
                className="quantity-button flex h-9 w-9 items-center justify-center rounded-full text-lg font-semibold"
                aria-label={isArabic ? "زيادة الكمية" : "Increase quantity"}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({
  isOpen,
  language,
  items,
  total,
  whatsappLink,
  note,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  const isArabic = language === "ar";

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-black/45 transition duration-300 ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer fixed bottom-0 top-0 z-[90] flex w-full sm:w-[min(92vw,420px)] flex-col transition duration-300 ${isArabic ? "left-0" : "right-0"} ${isOpen ? "translate-x-0" : isArabic ? "-translate-x-full" : "translate-x-full"}`}
        aria-hidden={!isOpen}
      >
        <div className="border-b border-[#ead9c0] px-5 py-4 dark:border-white/10">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
                {isArabic ? "الطلب" : "Cart"}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-stone-950 dark:text-white">
                {isArabic ? "سلة الطلب" : "Your Cart"}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bakery-toggle flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold"
              aria-label={isArabic ? "إغلاق السلة" : "Close cart"}
            >
              ×
            </button>
          </div>

          {items.length ? (
            <div className="mt-3">
              <button
                type="button"
                onClick={onClear}
                className="clear-cart-button rounded-full px-4 py-2 text-xs font-semibold"
              >
                {isArabic ? "حذف الكل" : "Clear all"}
              </button>
            </div>
          ) : null}
        </div>

        {items.length ? (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  language={language}
                  onIncrease={onIncrease}
                  onDecrease={onDecrease}
                  onRemove={onRemove}
                />
              ))}
            </div>

            <div className="border-t border-[#ead9c0] px-5 py-4 dark:border-white/10">
              <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-300">
                <span>{isArabic ? "الإجمالي" : "Total"}</span>
                <span className="font-display text-2xl font-bold text-stone-950 dark:text-white">
                  SAR {total}
                </span>
              </div>

              <p className="mt-3 text-sm text-stone-500 dark:text-stone-300">
                {note}
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-button mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition duration-200"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.62 2 2.2 6.4 2.2 11.82c0 1.74.45 3.43 1.31 4.92L2 22l5.41-1.42a9.8 9.8 0 0 0 4.62 1.18h.01c5.41 0 9.83-4.4 9.83-9.82a9.74 9.74 0 0 0-2.82-7.03Zm-7.01 15.2h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.21.84.86-3.12-.2-.32a8.14 8.14 0 0 1-1.25-4.37c0-4.5 3.67-8.17 8.19-8.17 2.19 0 4.24.85 5.79 2.39a8.1 8.1 0 0 1 2.39 5.78c0 4.51-3.67 8.19-8.18 8.19Zm4.49-6.14c-.25-.12-1.47-.72-1.7-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.79.96-.15.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.2-.74-.66-1.23-1.46-1.38-1.71-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.08 0 1.23.89 2.41 1.01 2.58.12.17 1.76 2.69 4.26 3.78.59.25 1.06.41 1.43.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
                </svg>
                <span>{isArabic ? "إرسال الطلب عبر واتساب" : "Send order via WhatsApp"}</span>
              </a>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center px-6 text-center">
            <div className="space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-accent)]/15 text-[var(--brand-accent)]">
                <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
                  <path d="M3 4.75A.75.75 0 0 1 3.75 4h1.03c.9 0 1.685.617 1.898 1.49l.146.6h12.424a1.75 1.75 0 0 1 1.694 2.19l-1.305 5.22a2.75 2.75 0 0 1-2.67 2.084H9.4a2.75 2.75 0 0 1-2.67-2.084L5.33 7.75h-.55a.75.75 0 0 1-.75-.75Zm3.872 2.84 1.314 5.258a1.25 1.25 0 0 0 1.214.92h8.57a1.25 1.25 0 0 0 1.214-.947l1.305-5.22a.25.25 0 0 0-.242-.311H6.872ZM9.25 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-stone-950 dark:text-white">
                {isArabic ? "السلة فارغة" : "Cart is empty"}
              </h3>
              <p className="text-sm leading-7 text-stone-500 dark:text-stone-300">
                {isArabic
                  ? "ابدأ بإضافة بعض الأصناف من القائمة وسيظهر طلبك هنا."
                  : "Start adding items from the menu and your order will appear here."}
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
