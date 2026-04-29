export function Preloader({ logo, language, visible }) {
  if (!visible) {
    return null;
  }

  return (
    <div className="preloader-screen fixed inset-0 z-[120] flex items-center justify-center px-6">
      <div className="preloader-panel text-center">
        <img
          src={logo}
          alt="Safar logo"
          className="preloader-logo mx-auto h-24 w-24 object-contain sm:h-28 sm:w-28"
        />

        <div className="preloader-ring mx-auto mt-6" aria-hidden="true" />

        <p className="mt-5 font-display text-2xl font-bold text-stone-950 dark:text-white">
          {language === "ar" ? "سفر للمعجنات" : "Safar Pastry"}
        </p>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-300">
          {language === "ar" ? "جارٍ تحضير المنيو..." : "Preparing the menu..."}
        </p>
      </div>
    </div>
  );
}
