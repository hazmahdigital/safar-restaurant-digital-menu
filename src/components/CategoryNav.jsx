export function CategoryNav({ categories, language, activeCategory, onJump, mode = "grid" }) {
  const isDrawer = mode === "drawer";

  return (
    <nav className={isDrawer ? "h-full" : "sticky top-[66px] z-40 sm:top-[72px]"}>
      <div
        className={`animate-nav-in ${
          isDrawer
            ? "category-nav-stack flex flex-col gap-3"
            : "category-nav-grid grid grid-flow-col auto-cols-[minmax(172px,1fr)] gap-3 overflow-x-auto pb-2 md:grid-flow-row md:grid-cols-4 xl:grid-cols-5"
        }`}
      >
        {categories.map((category, index) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onJump(category.id)}
              className={`category-card ${
                isDrawer
                  ? "min-h-[88px] rounded-[1.35rem] px-3 py-3 text-start"
                  : "min-h-[158px] rounded-[1.8rem] px-4 py-4 text-sm"
              } font-medium transition duration-200 ${
                isActive
                  ? "category-card-active shadow-lg"
                  : "border border-stone-200/80 bg-white text-stone-700 hover:-translate-y-1 hover:border-[var(--brand-accent)] hover:text-[var(--brand-primary)] dark:border-white/10 dark:bg-[#2c2119] dark:text-stone-100 dark:hover:border-[var(--brand-accent)] dark:hover:bg-[#382920]"
              }`}
              style={{ animationDelay: `${Math.min(index * 35, 280)}ms` }}
            >
              <span
                className={`flex h-full gap-3 ${
                  isDrawer
                    ? "items-center justify-start text-start"
                    : "flex-col items-center justify-center text-center"
                }`}
              >
                <img
                  src={category.image}
                  alt={category.name[language]}
                  loading="lazy"
                  decoding="async"
                  className={`object-cover shadow-sm ring-1 ring-black/5 dark:ring-white/10 ${
                    isDrawer
                      ? "h-16 w-16 shrink-0 rounded-[1.2rem]"
                      : "h-16 w-16 rounded-[1.4rem]"
                  }`}
                />
                <span className={isDrawer ? "min-w-0 flex-1" : ""}>
                  <span className="line-clamp-2 text-base font-bold leading-6">{category.name[language]}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
