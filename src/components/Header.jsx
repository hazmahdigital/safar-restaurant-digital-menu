export function Header({
  language,
  onLanguageToggle,
  theme,
  onThemeToggle,
  orderCount,
  onCartOpen,
  restaurantName,
  logo,
}) {
  const isArabic = language === "ar";

  function handleLanguageToggle() {
    onLanguageToggle();
  }

  function handleThemeToggle() {
    onThemeToggle();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d6c2a7]/60 bg-[#fff8ef]/88 backdrop-blur-xl dark:border-white/10 dark:bg-[#140f0c]/82">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-4">
          <div className="bakery-logo-frame flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] sm:h-[4.8rem] sm:w-[4.8rem] sm:rounded-[1.8rem]">
            <img src={logo} alt={`${restaurantName} logo`} className="h-8 w-8 object-contain sm:h-[3.65rem] sm:w-[3.65rem]" />
          </div>
          <div className="min-w-0 flex-1 sm:max-w-none">
            <p className="line-clamp-2 font-display text-[0.8rem] font-bold leading-tight tracking-tight text-stone-900 dark:text-stone-100 sm:text-[1.28rem] sm:line-clamp-1">
              {restaurantName}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={handleLanguageToggle}
            className="bakery-toggle rounded-full px-3 py-2 text-sm font-medium text-stone-700 transition duration-200 hover:-translate-y-0.5 dark:text-stone-200"
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
            title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
          >
            {isArabic ? "EN" : "AR"}
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            className="bakery-toggle flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition duration-200 hover:-translate-y-0.5 dark:text-stone-200"
            aria-label={isArabic ? "تبديل الوضع" : "Toggle theme"}
            title={isArabic ? "تبديل الوضع" : "Toggle theme"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M12 17.5A5.5 5.5 0 1 0 12 6.5a5.5 5.5 0 0 0 0 11Zm0-15.5a.75.75 0 0 1 .75.75V4a.75.75 0 0 1-1.5 0V2.75A.75.75 0 0 1 12 2Zm0 17.25a.75.75 0 0 1 .75.75v1.25a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75ZM4.22 5.28a.75.75 0 0 1 1.06 0l.88.88A.75.75 0 1 1 5.1 7.22l-.88-.88a.75.75 0 0 1 0-1.06Zm13.62 13.62a.75.75 0 0 1 1.06 0l.88.88a.75.75 0 1 1-1.06 1.06l-.88-.88a.75.75 0 0 1 0-1.06ZM2 12a.75.75 0 0 1 .75-.75H4a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 12Zm17.25-.75a.75.75 0 0 1 0 1.5H20a.75.75 0 0 1 0-1.5h1.25ZM5.1 16.78a.75.75 0 0 1 1.06 1.06l-.88.88a.75.75 0 1 1-1.06-1.06l.88-.88Zm13.62-10.62a.75.75 0 0 1 1.06-1.06l-.88.88a.75.75 0 1 1-1.06-1.06l.88-.88Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M20.742 13.045A8.25 8.25 0 0 1 10.955 3.258a.75.75 0 0 0-.91-.91A9.75 9.75 0 1 0 21.652 13.955a.75.75 0 0 0-.91-.91Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={onCartOpen}
            className="brand-badge cart-badge relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white"
            aria-label={isArabic ? `عدد الطلبات ${orderCount}` : `Order count ${orderCount}`}
            title={isArabic ? `عدد الطلبات ${orderCount}` : `Order count ${orderCount}`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M3 4.75A.75.75 0 0 1 3.75 4h1.03c.9 0 1.685.617 1.898 1.49l.146.6h12.424a1.75 1.75 0 0 1 1.694 2.19l-1.305 5.22a2.75 2.75 0 0 1-2.67 2.084H9.4a2.75 2.75 0 0 1-2.67-2.084L5.33 7.75h-.55a.75.75 0 0 1-.75-.75Zm3.872 2.84 1.314 5.258a1.25 1.25 0 0 0 1.214.92h8.57a1.25 1.25 0 0 0 1.214-.947l1.305-5.22a.25.25 0 0 0-.242-.311H6.872ZM9.25 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            </svg>
            <span className="cart-count absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none">
              {orderCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={handleLanguageToggle}
            className="bakery-toggle rounded-full px-2.5 py-2 text-xs font-bold text-stone-700 transition duration-200 dark:text-stone-200"
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
            title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
          >
            {isArabic ? "EN" : "AR"}
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            className="bakery-toggle flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition duration-200 dark:text-stone-200"
            aria-label={isArabic ? "تبديل الوضع" : "Toggle theme"}
            title={isArabic ? "تبديل الوضع" : "Toggle theme"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M12 17.5A5.5 5.5 0 1 0 12 6.5a5.5 5.5 0 0 0 0 11Zm0-15.5a.75.75 0 0 1 .75.75V4a.75.75 0 0 1-1.5 0V2.75A.75.75 0 0 1 12 2Zm0 17.25a.75.75 0 0 1 .75.75v1.25a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75ZM4.22 5.28a.75.75 0 0 1 1.06 0l.88.88A.75.75 0 1 1 5.1 7.22l-.88-.88a.75.75 0 0 1 0-1.06Zm13.62 13.62a.75.75 0 0 1 1.06 0l.88.88a.75.75 0 1 1-1.06 1.06l-.88-.88a.75.75 0 0 1 0-1.06ZM2 12a.75.75 0 0 1 .75-.75H4a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 12Zm17.25-.75a.75.75 0 0 1 0 1.5H20a.75.75 0 0 1 0-1.5h1.25ZM5.1 16.78a.75.75 0 0 1 1.06 1.06l-.88.88a.75.75 0 1 1-1.06-1.06l.88-.88Zm13.62-10.62a.75.75 0 0 1 1.06-1.06l-.88.88a.75.75 0 1 1-1.06-1.06l.88-.88Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M20.742 13.045A8.25 8.25 0 0 1 10.955 3.258a.75.75 0 0 0-.91-.91A9.75 9.75 0 1 0 21.652 13.955a.75.75 0 0 0-.91-.91Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={onCartOpen}
            className="brand-badge cart-badge relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white"
            aria-label={isArabic ? `عدد الطلبات ${orderCount}` : `Order count ${orderCount}`}
            title={isArabic ? `عدد الطلبات ${orderCount}` : `Order count ${orderCount}`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M3 4.75A.75.75 0 0 1 3.75 4h1.03c.9 0 1.685.617 1.898 1.49l.146.6h12.424a1.75 1.75 0 0 1 1.694 2.19l-1.305 5.22a2.75 2.75 0 0 1-2.67 2.084H9.4a2.75 2.75 0 0 1-2.67-2.084L5.33 7.75h-.55a.75.75 0 0 1-.75-.75Zm3.872 2.84 1.314 5.258a1.25 1.25 0 0 0 1.214.92h8.57a1.25 1.25 0 0 0 1.214-.947l1.305-5.22a.25.25 0 0 0-.242-.311H6.872ZM9.25 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            </svg>
            <span className="cart-count absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none">
              {orderCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
