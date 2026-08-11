"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import ThemeToggle from "./ThemeToggle";
import { getCurrentAuthUser, type AuthUser } from "@/lib/api";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function checkAuth() {
      try {
        const authUser = await getCurrentAuthUser();
        setUser(authUser);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoadingUser(false);
      }
    }

    checkAuth();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notificationOpen &&
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-background text-foreground dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <div className="border-b border-brand-line dark:border-slate-800 transition-colors">
        <div className="mx-auto flex h-16 max-w-[1460px] items-center justify-between gap-4 px-4 sm:px-5 md:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="text-[20px] font-extrabold text-brand-accent dark:text-white sm:text-[24px] transition-colors">
              OH!CHUAN
            </span>
            <span className="relative -top-[3px] rounded border border-brand-line bg-brand-soft px-3.5 py-0.5 text-[10px] font-bold tracking-widest text-brand-primary sm:px-4.5 sm:py-1 sm:text-xs transition-colors">
              PRO
            </span>
          </Link>

          <nav className="hidden h-full items-center gap-8 text-[15px] font-semibold lg:flex">
            <Link
              href="/"
              className="flex h-full items-center border-b-2 border-brand-primary text-brand-primary transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="#ecommerce"
              className="flex h-full items-center border-b-2 border-transparent text-foreground hover:text-brand-primary dark:text-slate-200 transition-colors"
            >
              Sàn TMĐT
            </Link>
            <Link
              href="#leaderboard"
              className="flex h-full items-center border-b-2 border-transparent text-foreground hover:text-brand-primary dark:text-slate-200 transition-colors"
            >
              Bảng xếp hạng
            </Link>
            <Link
              href="/dashboard"
              className="flex h-full items-center border-b-2 border-transparent text-foreground hover:text-brand-primary dark:text-slate-200 transition-colors"
            >
              Công cụ
            </Link>
            <Link
              href="#"
              className="flex h-full items-center border-b-2 border-transparent text-foreground hover:text-brand-primary dark:text-slate-200 transition-colors"
            >
              Bảng giá
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <button
              aria-label="Thông báo"
              className="relative hidden h-10 w-10 items-center justify-center rounded-xl border border-brand-line text-brand-accent hover:border-brand-primary hover:bg-brand-soft dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors sm:flex sm:h-11 sm:w-11"
              type="button"
              onClick={() => setNotificationOpen(!notificationOpen)}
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
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-sm bg-brand-primary" />
            </button>
            <Link
              aria-label="Tài khoản"
              href="/me"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand-accent hover:bg-brand-soft/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors sm:h-11 sm:w-11"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.1 0-7.5 2.1-7.5 4.7 0 .7.6 1.3 1.3 1.3h12.4c.7 0 1.3-.6 1.3-1.3 0-2.6-3.4-4.7-7.5-4.7Z" />
              </svg>
            </Link>
            <button
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line text-brand-accent hover:border-brand-primary hover:bg-brand-soft dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
            >
              {mobileMenuOpen ? (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {notificationOpen && (
        <div
          ref={notificationRef}
          className="absolute right-4 top-[4.5rem] z-[60] w-80 rounded-xl border border-brand-line bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:right-5 md:right-10"
        >
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground dark:text-slate-100">
                Thông báo
              </h3>
              <button
                onClick={() => setNotificationOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label="Đóng thông báo"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="py-8 text-center">
              {isLoadingUser ? (
                <div className="flex justify-center">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand-primary border-t-transparent"></div>
                </div>
              ) : user ? (
                <div className="space-y-2">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-300 dark:text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                    />
                  </svg>
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    Chưa có thông báo
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-300 dark:text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    Vui lòng đăng nhập để xem thông báo
                  </p>
                  <Link
                    href="/login"
                    className="inline-block mt-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-primary/90 transition-colors"
                    onClick={() => setNotificationOpen(false)}
                  >
                    Đăng nhập
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-full z-[60] border-b border-brand-line bg-background/98 shadow-xl backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/98 lg:hidden transition-colors">
          <nav className="mx-auto flex max-w-[1460px] flex-col px-4 py-3 sm:px-5">
            <Link
              href="/"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-brand-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Trang chủ
            </Link>
            <Link
              href="#ecommerce"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-foreground hover:bg-brand-soft hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sàn TMĐT
            </Link>
            <Link
              href="#leaderboard"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-foreground hover:bg-brand-soft hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Bảng xếp hạng
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-foreground hover:bg-brand-soft hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Công cụ
            </Link>
            <Link
              href="#"
              className="rounded-lg px-4 py-3 text-[15px] font-semibold text-foreground hover:bg-brand-soft hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-900 transition-colors"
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
