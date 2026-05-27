import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import { CategoryNav } from "./components/CategoryNav";
import { MenuSection } from "./components/MenuSection";
import { Preloader } from "./components/Preloader";
import { ScrollTopButton } from "./components/ScrollTopButton";
import { Toast } from "./components/Toast";
import menuData from "./data/menu.json";
const CartDrawer = lazy(() =>
  import("./components/CartDrawer").then((module) => ({ default: module.CartDrawer })),
);

const languageLabels = {
  en: {
    menuTitle: "Choose a category",
    categoriesButton: "Categories",
    closeCategories: "Close categories",
    removed: "Item removed from cart",
    cleared: "Cart cleared",
    cartNote: "Review the order and send it to WhatsApp",
    searchPlaceholder: "Search items or categories",
    searchHint: "Search by category or item name.",
    noResultsTitle: "No matching items found",
    noResultsText: "Try another name or category keyword.",
  },
  ar: {
    menuTitle: "اختر القسم",
    categoriesButton: "التصنيفات",
    closeCategories: "إغلاق التصنيفات",
    removed: "تم حذف المنتج من السلة",
    cleared: "تم تفريغ السلة",
    cartNote: "راجع الطلب ثم أرسله إلى واتساب",
    searchPlaceholder: "ابحث عن صنف أو قسم",
    searchHint: "يمكنك البحث باسم القسم أو اسم المنتج.",
    noResultsTitle: "لم يتم العثور على نتائج",
    noResultsText: "جرّب كلمة أخرى أو اسم قسم مختلف.",
  },
};

function getInitialTheme() {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const savedTheme = window.localStorage.getItem("hazmah-theme");
    if (savedTheme) {
      return savedTheme;
    }
  } catch {
    return "light";
  }

  return typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialLanguage() {
  return "ar";
}

export default function App() {
  const { branding, restaurant, categories } = menuData;
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(getInitialLanguage);
  const [orderItems, setOrderItems] = useState([]);
  const [toast, setToast] = useState(null);
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCategoryPanelOpen, setIsCategoryPanelOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Sync theme and document direction so the whole interface flips cleanly.
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.setAttribute("lang", language);
    document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");

    try {
      window.localStorage.setItem("hazmah-theme", theme);
    } catch {
      // Ignore storage issues in restricted webviews.
    }
  }, [theme, language]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 2600);

    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  useEffect(() => {
    // Some in-app browsers can miss the window load event; always release the UI.
    const timeoutId = window.setTimeout(() => {
      setShowPreloader(false);
    }, 450);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 520);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen || isCategoryPanelOpen ? "hidden" : "";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsCartOpen(false);
        setIsCategoryPanelOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, isCategoryPanelOpen]);

  const labels = useMemo(() => languageLabels[language], [language]);
  const normalizedSearch = useMemo(() => searchQuery.trim().toLowerCase(), [searchQuery]);
  const filteredCategories = useMemo(() => {
    if (!normalizedSearch) {
      return categories;
    }

    return categories
      .map((category) => {
        const categoryMatches =
          category.name.ar.toLowerCase().includes(normalizedSearch) ||
          category.name.en.toLowerCase().includes(normalizedSearch);

        if (categoryMatches) {
          return category;
        }

        const filteredItems = category.items
          .map((item) => {
            const itemMatches =
            item.name.ar.toLowerCase().includes(normalizedSearch) ||
            item.name.en.toLowerCase().includes(normalizedSearch);

            if (itemMatches) {
              return item;
            }

            const matchingVariants = Array.isArray(item.variants)
              ? item.variants.filter((variant) => {
                  return (
                    variant.name.ar.toLowerCase().includes(normalizedSearch) ||
                    variant.name.en.toLowerCase().includes(normalizedSearch)
                  );
                })
              : [];

            return matchingVariants.length ? { ...item, variants: matchingVariants } : null;
          })
          .filter(Boolean);

        return filteredItems.length ? { ...category, items: filteredItems } : null;
      })
      .filter(Boolean);
  }, [categories, normalizedSearch]);

  useEffect(() => {
    if (typeof window.IntersectionObserver !== "function") {
      return undefined;
    }

    // Watch visible sections to highlight the active category pill while scrolling.
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveCategory(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0.1,
      },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!filteredCategories.length) {
      return;
    }

    const currentExists = filteredCategories.some((category) => category.id === activeCategory);
    if (!currentExists) {
      setActiveCategory(filteredCategories[0].id);
    }
  }, [activeCategory, filteredCategories]);
  const orderCount = useMemo(
    () => orderItems.reduce((total, item) => total + item.quantity, 0),
    [orderItems],
  );
  const orderTotal = useMemo(
    () => orderItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [orderItems],
  );
  const whatsappLink = useMemo(() => {
    if (!orderItems.length) {
      return "";
    }

    const phone = (branding.whatsAppNumber || "").replace(/\D/g, "");
    const lineItems = orderItems
      .map((item, index) => {
        const variantName = item.selectedVariant ? ` - ${item.selectedVariant.name[language]}` : "";

        return `${index + 1}. ${item.name[language]}${variantName} x${item.quantity} - SAR ${item.price * item.quantity}`;
      })
      .join("\n");

    const message =
      language === "ar"
        ? [
            `مرحبا ${restaurant.name.ar}`,
            "أرغب في طلب الأصناف التالية:",
            "",
            lineItems,
            "",
            `الإجمالي: SAR ${orderTotal}`,
          ].join("\n")
        : [
            `Hello ${restaurant.name.en},`,
            "I would like to order the following items:",
            "",
            lineItems,
            "",
            `Total: SAR ${orderTotal}`,
          ].join("\n");

    return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : "";
  }, [branding.whatsAppNumber, language, orderItems, orderTotal, restaurant.name.ar, restaurant.name.en]);

  function handleAddToOrder(item) {
    const parentItemId = item.selectedVariant
      ? item.id.replace(`-${item.selectedVariant.id}`, "")
      : item.id;
    const showParentWithSize = [
      "app-1-fries",
      "juice-1-orange",
      "juice-2-cocktail",
      "juice-3-pomegranate",
    ].includes(parentItemId);
    const cartItemName =
      item.selectedVariant && showParentWithSize
        ? {
            ar: `${item.name.ar} - ${item.selectedVariant.name.ar}`,
            en: `${item.name.en} - ${item.selectedVariant.name.en}`,
          }
        : item.selectedVariant
          ? item.selectedVariant.name
          : item.name;

    setOrderItems((current) => {
      const existingItem = current.find((entry) => entry.id === item.id);

      if (existingItem) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }

      return [
        ...current,
        {
          id: item.id,
          name: cartItemName,
          image: item.selectedVariant?.image || item.image || item.categoryImage,
          price: item.selectedVariant ? item.selectedVariant.price : item.price,
          selectedVariant: null,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);

    setToast({
      id: Date.now(),
      title:
        language === "ar"
          ? "تمت إضافة المنتج إلى الطلب بنجاح"
          : "Item added to order successfully",
      message: item.selectedVariant ? item.selectedVariant.name[language] : item.name[language],
    });
  }

  function handleIncreaseQuantity(itemId) {
    setOrderItems((current) =>
      current.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function handleDecreaseQuantity(itemId) {
    setOrderItems((current) =>
      current.flatMap((item) => {
        if (item.id !== itemId) {
          return [item];
        }

        if (item.quantity <= 1) {
          return [];
        }

        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  }

  function handleRemoveItem(itemId) {
    const removedItem = orderItems.find((item) => item.id === itemId);

    setOrderItems((current) => current.filter((item) => item.id !== itemId));

    if (removedItem) {
      setToast({
        id: Date.now(),
        title: labels.removed,
        message: removedItem.selectedVariant
          ? `${removedItem.name[language]} - ${removedItem.selectedVariant.name[language]}`
          : removedItem.name[language],
      });
    }
  }

  function handleClearCart() {
    if (!orderItems.length) {
      return;
    }

    setOrderItems([]);
    setToast({
      id: Date.now(),
      title: labels.cleared,
      message: language === "ar" ? "تم حذف جميع المنتجات من السلة" : "All items were removed from the cart",
    });
  }

  function handleJump(categoryId) {
    const section = document.getElementById(categoryId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCategory(categoryId);
      setIsCategoryPanelOpen(false);
    }
  }

  function toggleLanguage() {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
  }

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
      className="page-shell-animated min-h-screen bg-hero-glow text-ink transition-colors duration-300 dark:bg-hero-glow-dark dark:text-white"
      style={{
        "--brand-primary": branding.colors.primary,
        "--brand-accent": branding.colors.accent,
        "--brand-soft": branding.colors.soft,
        "--brand-success": branding.colors.success,
      }}
    >
      <Preloader logo={branding.logo} language={language} visible={showPreloader} />

      <div className="page-orb page-orb-one" />
      <div className="page-orb page-orb-two" />
      <div className="page-grid-overlay" />

      <div className={`relative z-10 ${showPreloader ? "opacity-0" : "animate-header-in"}`}>
        <Header
          language={language}
          onLanguageToggle={toggleLanguage}
          theme={theme}
          onThemeToggle={toggleTheme}
          orderCount={orderCount}
          onCartOpen={() => setIsCartOpen(true)}
          restaurantName={restaurant.name[language]}
          logo={branding.logo}
        />
      </div>

      <Toast toast={toast} language={language} onClose={() => setToast(null)} />
      <Suspense fallback={null}>
        <CartDrawer
          isOpen={isCartOpen}
          language={language}
          items={orderItems}
          total={orderTotal}
          whatsappLink={whatsappLink}
          note={labels.cartNote}
          onClose={() => setIsCartOpen(false)}
          onIncrease={handleIncreaseQuantity}
          onDecrease={handleDecreaseQuantity}
          onRemove={handleRemoveItem}
          onClear={handleClearCart}
        />
      </Suspense>
      <ScrollTopButton language={language} visible={showScrollTop} onClick={scrollToTop} />

      {isCategoryPanelOpen ? (
        <>
          <div
            className="category-drawer-backdrop fixed inset-0 z-[75] bg-black/45 transition duration-300 md:hidden"
            onClick={() => setIsCategoryPanelOpen(false)}
          />
          <aside
            className={`category-drawer-panel fixed bottom-0 top-0 z-[80] w-[88vw] max-w-[340px] px-4 py-5 transition duration-300 md:hidden ${
              language === "ar" ? "right-0 translate-x-0" : "left-0 translate-x-0"
            }`}
            aria-hidden={false}
          >
            <div className="category-rail-shell flex h-full flex-col overflow-hidden rounded-[1.8rem] p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-accent)]">
                    {restaurant.name[language]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-stone-950 dark:text-white">
                    {labels.menuTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCategoryPanelOpen(false)}
                  className="category-close-button flex h-11 w-11 items-center justify-center rounded-2xl text-stone-700 transition dark:text-stone-100"
                  aria-label={labels.closeCategories}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M6 6 18 18" strokeLinecap="round" />
                    <path d="M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                <CategoryNav
                  categories={filteredCategories}
                  language={language}
                  activeCategory={activeCategory}
                  onJump={handleJump}
                  mode="drawer"
                />
              </div>
            </div>
          </aside>
        </>
      ) : null}

      <main className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 ${showPreloader ? "opacity-0" : "animate-page-in"}`}>
        <section className={`space-y-4 ${showPreloader ? "opacity-0" : "animate-stage-in stage-delay-1"}`}>
          <div className="category-stage menu-surface rounded-[2.2rem] px-4 py-5 sm:px-6 sm:py-6">
            <div className="w-full">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-accent)]">
                {restaurant.name[language]}
              </p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-[2rem] font-bold leading-tight text-stone-950 dark:text-white sm:text-4xl">
                  {labels.menuTitle}
                </h2>
              </div>
              <div className="search-shell mt-5 flex items-center gap-3 rounded-[1.6rem] px-4 py-3">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-stone-400 dark:text-stone-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                  <circle cx="11" cy="11" r="6" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={labels.searchPlaceholder}
                  className="w-full border-0 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400 dark:text-stone-100 dark:placeholder:text-stone-500"
                />
              </div>
              <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">{labels.searchHint}</p>

              {filteredCategories.length ? (
                <div className="mt-5 flex w-full items-center gap-3 md:hidden">
                  <button
                    type="button"
                    onClick={() => setIsCategoryPanelOpen(true)}
                    className="category-control-button inline-flex w-full items-center justify-between gap-3 rounded-[1.4rem] px-4 py-3 text-sm font-semibold text-stone-900 transition dark:text-white"
                  >
                    <span>{labels.categoriesButton}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-[1rem] bg-[var(--brand-accent)] text-stone-950 shadow-sm">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                        <path d="M4 7h16" strokeLinecap="round" />
                        <path d="M4 12h16" strokeLinecap="round" />
                        <path d="M4 17h10" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </div>
              ) : null}
            </div>

            {filteredCategories.length ? (
              <div className="mt-5 hidden md:block">
                <CategoryNav
                  categories={filteredCategories}
                  language={language}
                  activeCategory={activeCategory}
                  onJump={handleJump}
                />
              </div>
            ) : null}
          </div>
        </section>

        <div className={`space-y-10 ${showPreloader ? "opacity-0" : "animate-stage-in stage-delay-2"}`}>
          {filteredCategories.length ? (
            filteredCategories.map((category) => (
              <MenuSection
                key={category.id}
                category={category}
                language={language}
                onAddToOrder={handleAddToOrder}
              />
            ))
          ) : (
            <div className="empty-search-state rounded-[2rem] px-6 py-10 text-center">
              <h3 className="font-display text-2xl font-bold text-stone-950 dark:text-white">
                {labels.noResultsTitle}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-500 dark:text-stone-300">
                {labels.noResultsText}
              </p>
            </div>
          )}
        </div>

      </main>

      <footer className={`relative z-10 px-4 pb-10 text-center text-sm text-stone-500 dark:text-stone-400 ${showPreloader ? "opacity-0" : "animate-footer-in"}`}>
        {language === "ar" ? (
          <>
            تم التصميم والتطوير بواسطة{" "}
            <a
              href="http://hazmahdigital.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--brand-accent-strong)] transition hover:text-[var(--brand-accent)]"
            >
              مؤسسة الحزمة الرقمية المبتكرة
            </a>{" "}
            &copy; {currentYear}
          </>
        ) : (
          <>
            Designed and developed by{" "}
            <a
              href="http://hazmahdigital.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--brand-accent-strong)] transition hover:text-[var(--brand-accent)]"
            >
              Al Hazmah Innovative Digital Establishment
            </a>{" "}
            &copy; {currentYear}
          </>
        )}
      </footer>
    </div>
  );
}







