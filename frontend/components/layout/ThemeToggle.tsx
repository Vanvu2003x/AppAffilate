"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <button aria-label="Đổi giao diện sáng hoặc tối" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#efc6ad] text-[#c65f2f] hover:border-[#df7542] hover:bg-[#fff4ed] dark:border-slate-700 dark:text-slate-200" onClick={toggleTheme} type="button">
      <svg aria-hidden="true" className="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20.25 14.15A8.5 8.5 0 0 1 9.85 3.75 8.5 8.5 0 1 0 20.25 14.15Z" /></svg>
      <svg aria-hidden="true" className="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
    </button>
  );
}
