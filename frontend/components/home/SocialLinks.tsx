function TelegramIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.48 2.4a.75.75 0 0 0-.93.94l2.43 7.91h8.52a.75.75 0 0 1 0 1.5H4.98l-2.43 7.9a.75.75 0 0 0 .93.95 60.5 60.5 0 0 0 18.44-8.99.75.75 0 0 0 0-1.22A60.5 60.5 0 0 0 3.48 2.4Z" />
    </svg>
  );
}

function LinkArrow() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14m-6-6 6 6-6 6"
      />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <section className="mt-4 rounded-xl border border-brand-line bg-background p-4 shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 sm:p-5 transition-colors">
      <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-brand-primary sm:text-xs transition-colors">
            Cộng đồng
          </p>
          <h2 className="mt-1 text-base font-bold text-foreground dark:text-slate-50 sm:text-lg transition-colors">
            Kết nối để nhận ưu đãi và cập nhật mới nhất
          </h2>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
          <button className="flex min-h-12 items-center gap-3 rounded-lg border border-brand-line bg-background px-3 text-left transition-all hover:border-brand-primary hover:bg-brand-soft dark:border-slate-700 dark:bg-slate-950 dark:hover:border-brand-primary dark:hover:bg-slate-900 sm:min-h-14 sm:min-w-56 sm:px-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-[10px] font-bold text-white sm:h-9 sm:w-9 sm:text-xs transition-colors">
              Zalo
            </span>
            <span className="flex-1">
              <span className="block text-[13px] font-bold text-foreground dark:text-slate-50 sm:text-sm transition-colors">
                Nhóm Zalo
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-brand-primary sm:text-xs transition-colors">
                Tham gia ngay <LinkArrow />
              </span>
            </span>
          </button>

          <button className="flex min-h-12 items-center gap-3 rounded-lg border border-brand-line bg-background px-3 text-left transition-all hover:border-brand-primary hover:bg-brand-soft dark:border-slate-700 dark:bg-slate-950 dark:hover:border-brand-primary dark:hover:bg-slate-900 sm:min-h-14 sm:min-w-56 sm:px-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-accent text-white sm:h-9 sm:w-9 transition-colors">
              <TelegramIcon />
            </span>
            <span className="flex-1">
              <span className="block text-[13px] font-bold text-foreground dark:text-slate-50 sm:text-sm transition-colors">
                Nhóm Telegram
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-brand-primary sm:text-xs transition-colors">
                Tham gia ngay <LinkArrow />
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
