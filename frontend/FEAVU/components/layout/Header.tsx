"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-[#3a312b] dark:bg-slate-950 dark:text-slate-100">
      <div className="border-b border-[#f0ded3] dark:border-slate-800">
        <div className="mx-auto flex h-16 max-w-[1460px] items-center justify-between gap-4 px-4 sm:px-5 md:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="text-[20px] font-extrabold text-[#c65f2f] dark:text-white sm:text-[24px]">
              OH!CHUAN
            </span>
            <span className="relative -top-[3px] rounded border border-[#efd7c8] bg-[#fff6ef] px-3.5 py-0.5 text-[10px] font-bold tracking-widest text-[#df7542] sm:px-4.5 sm:py-1 sm:text-xs">
              PRO
            </span>
          </Link>

          <nav className="hidden h-full items-center gap-8 text-[15px] font-semibold lg:flex">
            <Link
              href="/"
              className="flex h-full items-center border-b-2 border-[#df7542] text-[#df7542]"
            >
              Trang chủ
            </Link>
            <Link
              href="#ecommerce"
              className="flex h-full items-center border-b-2 border-transparent text-[#3a312b] hover:text-[#df7542] dark:text-slate-200"
            >
              Sàn TMĐT
            </Link>
            <Link
              href="#leaderboard"
              className="flex h-full items-center border-b-2 border-transparent text-[#3a312b] hover:text-[#df7542] dark:text-slate-200"
            >
              Bảng xếp hạng
            </Link>
            <Link
              href="/dashboard"
              className="flex h-full items-center border-b-2 border-transparent text-[#3a312b] hover:text-[#df7542] dark:text-slate-200"
            >
              Công cụ
            </Link>
            <Link
              href="#"
              className="flex h-full items-center border-b-2 border-transparent text-[#3a312b] hover:text-[#df7542] dark:text-slate-200"
            >
              Bảng giá
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <button
              aria-label="Thông báo"
              className="relative hidden h-10 w-10 items-center justify-center rounded-xl border border-[#efc6ad] text-[#c65f2f] hover:border-[#df7542] hover:bg-[#fff4ed] dark:border-slate-700 dark:text-slate-200 sm:flex sm:h-11 sm:w-11"
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 0 1-6 0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-sm bg-[#eb8354]" />
            </button>
            <Link
              aria-label="Tài khoản"
              href="/me"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff0e7] text-[#c65f2f] hover:bg-[#ffe3d2] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:h-11 sm:w-11"
            >
              <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.1 0-7.5 2.1-7.5 4.7 0 .7.6 1.3 1.3 1.3h12.4c.7 0 1.3-.6 1.3-1.3 0-2.6-3.4-4.7-7.5-4.7Z" />
              </svg>
            </Link>
            <button
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#efc6ad] text-[#c65f2f] hover:border-[#df7542] hover:bg-[#fff4ed] dark:border-slate-700 dark:text-slate-200 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
            >
              {mobileMenuOpen ? (
                <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-full z-[60] border-b border-[#f0ded3] bg-white/98 shadow-[0_18px_40px_rgba(223,117,66,0.14)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/98 lg:hidden">
          <nav className="mx-auto flex max-w-[1460px] flex-col px-4 py-3 sm:px-5">
            <Link
              href="/"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-[#df7542]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Trang chủ
            </Link>
            <Link
              href="#ecommerce"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-[#3a312b] hover:bg-[#fff4ed] hover:text-[#df7542] dark:text-slate-200 dark:hover:bg-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sàn TMĐT
            </Link>
            <Link
              href="#leaderboard"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-[#3a312b] hover:bg-[#fff4ed] hover:text-[#df7542] dark:text-slate-200 dark:hover:bg-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Bảng xếp hạng
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-[#3a312b] hover:bg-[#fff4ed] hover:text-[#df7542] dark:text-slate-200 dark:hover:bg-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Công cụ
            </Link>
            <Link
              href="#"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-[#3a312b] hover:bg-[#fff4ed] hover:text-[#df7542] dark:text-slate-200 dark:hover:bg-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Bảng giá
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
