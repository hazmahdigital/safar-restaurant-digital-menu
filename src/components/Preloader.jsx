export function Preloader({ logo, language, visible }) {
  if (!visible) {
    return null;
  }

  return (
    <div className="preloader-screen fixed inset-0 z-[120] flex items-center justify-center px-6">
      <div className="preloader-panel text-center">
        <div className="preloader-logo-wrap mx-auto flex h-28 w-28 items-center justify-center rounded-[2rem]">
          <img src={logo} alt="Safar logo" className="h-20 w-20 object-contain" />
        </div>

        <div className="preloader-ring mt-6 mx-auto" aria-hidden="true" />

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
