export function Toast({ toast, language, onClose }) {
  if (!toast) {
    return null;
  }

  return (
    <div className="toast-stack pointer-events-none fixed top-24 z-[70] w-[min(92vw,360px)]">
      <div className="toast-success pointer-events-auto animate-toast-in rounded-2xl px-4 py-4 text-sm text-white shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold">{toast.title}</p>
            <p className="mt-1 text-white/85">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/25 px-2 py-1 text-xs text-white/90 transition hover:bg-white/10"
          >
            {language === "ar" ? "إغلاق" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
}
