import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-background dark:border-slate-800 dark:bg-slate-950 transition-colors">
      <div className="container mx-auto grid gap-6 px-4 py-6 sm:gap-8 sm:py-8 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight text-brand-accent dark:text-white sm:text-xl transition-colors">
              OH!CHUAN
            </span>
            <span className="rounded border border-brand-line bg-brand-soft px-3.5 py-0.5 text-[10px] font-bold tracking-widest text-brand-primary sm:px-4.5 sm:py-1 sm:text-xs transition-colors">
              PRO
            </span>
          </div>
          <p className="mt-2 max-w-sm text-[13px] leading-6 text-foreground/80 dark:text-slate-400 sm:mt-3 sm:text-sm transition-colors">
            Nền tảng hỗ trợ tạo link mua sắmm, theo dõi chiết khấu và quản lý số
            dư affiliate.
          </p>
        </div>

        <div>
          <h2 className="text-[13px] font-bold text-foreground dark:text-slate-50 sm:text-sm transition-colors">
            Liên kết
          </h2>
          <div className="mt-2 grid gap-1.5 text-[13px] text-foreground/70 dark:text-slate-400 sm:mt-3 sm:gap-2 sm:text-sm">
            <Link
              href="/"
              className="hover:text-brand-primary transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="/dashboard"
              className="hover:text-brand-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/me"
              className="hover:text-brand-primary transition-colors"
            >
              Tài khoản
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-[13px] font-bold text-foreground dark:text-slate-50 sm:text-sm transition-colors">
            Hỗ trợ
          </h2>
          <div className="mt-2 grid gap-1.5 text-[13px] text-foreground/70 dark:text-slate-400 sm:mt-3 sm:gap-2 sm:text-sm transition-colors">
            <span>Email: support@ohchuan.vn</span>
            <span>Zalo / Telegram: OHCHUAN</span>
            <span>Thời gian: 08:00 - 22:00</span>
          </div>
        </div>
      </div>
      <div className="border-t border-brand-line/60 px-4 py-3 text-center text-[11px] text-foreground/60 dark:border-slate-800 dark:text-slate-500 sm:py-4 sm:text-xs transition-colors">
        © 2026 OH!CHUAN PRO. All rights reserved.
      </div>
    </footer>
  );
}
