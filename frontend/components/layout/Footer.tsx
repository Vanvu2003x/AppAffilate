import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#f0ded3] bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container mx-auto grid gap-6 px-4 py-6 sm:gap-8 sm:py-8 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight text-[#c65f2f] dark:text-white sm:text-xl">
              OH!CHUAN
            </span>
            <span className="rounded border border-[#efd7c8] bg-[#fff6ef] px-3.5 py-0.5 text-[10px] font-bold tracking-widest text-[#df7542] sm:px-4.5 sm:py-1 sm:text-xs">
              PRO
            </span>
          </div>
          <p className="mt-2 max-w-sm text-[13px] leading-6 text-[#6f625b] dark:text-slate-400 sm:mt-3 sm:text-sm">
            Nền tảng hỗ trợ tạo link mua sắmm, theo dõi chiết khấu và quản lý số
            dư affiliate.
          </p>
        </div>

        <div>
          <h2 className="text-[13px] font-bold text-[#3a312b] dark:text-slate-50 sm:text-sm">
            Liên kết
          </h2>
          <div className="mt-2 grid gap-1.5 text-[13px] text-[#6f625b] dark:text-slate-400 sm:mt-3 sm:gap-2 sm:text-sm">
            <Link href="/" className="hover:text-[#df7542]">
              Trang chủ
            </Link>
            <Link href="/dashboard" className="hover:text-[#df7542]">
              Dashboard
            </Link>
            <Link href="/me" className="hover:text-[#df7542]">
              Tài khoản
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-[13px] font-bold text-[#3a312b] dark:text-slate-50 sm:text-sm">
            Hỗ trợ
          </h2>
          <div className="mt-2 grid gap-1.5 text-[13px] text-[#6f625b] dark:text-slate-400 sm:mt-3 sm:gap-2 sm:text-sm">
            <span>Email: support@ohchuan.vn</span>
            <span>Zalo / Telegram: OHCHUAN</span>
            <span>Thời gian: 08:00 - 22:00</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#f5e5da] px-4 py-3 text-center text-[11px] text-[#8a7a70] dark:border-slate-800 dark:text-slate-500 sm:py-4 sm:text-xs">
        © 2026 OH!CHUAN PRO. All rights reserved.
      </div>
    </footer>
  );
}
