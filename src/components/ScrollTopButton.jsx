export function ScrollTopButton({ language, visible, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={language === "ar" ? "العودة إلى الأعلى" : "Scroll to top"}
      className={`scroll-top-button fixed bottom-6 z-[65] hidden h-14 w-14 items-center justify-center rounded-[1.25rem] text-black shadow-card transition-all duration-300 sm:flex ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
    </button>
  );
}

