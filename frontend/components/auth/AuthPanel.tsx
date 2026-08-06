"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { login, register } from "@/lib/api";

type AuthMode = "login" | "register";

const inputClassName =
  "mt-1 min-h-11 w-full rounded-lg border border-brand-line bg-background px-3 py-2 text-foreground outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:border-brand-primary";

export default function AuthPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password, name);
      }

      router.push("/me");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể đăng nhập");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border border-brand-line bg-background shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-950 md:grid-cols-[1fr_420px] transition-colors">
      <div className="hidden bg-brand-accent p-8 text-white md:flex md:flex-col md:justify-between transition-colors">
        <div>
          <p className="inline-flex rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
            OH!CHUAN Affiliate
          </p>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight">
            Đăng nhập để tạo link, theo dõi ví và rút tiền dễ hơn
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/85">
            Một tài khoản dùng cho hồ sơ, ví affiliate, ngân hàng nhận tiền và
            công cụ tạo link mua sắm.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          {[
            ["Link", "Tạo nhanh"],
            ["Ví", "Theo dõi"],
            ["Bank", "Rút tiền"],
          ].map(([title, desc]) => (
            <div
              className="rounded-lg border border-white/25 bg-white/10 p-3"
              key={title}
            >
              <p className="text-lg font-bold">{title}</p>
              <p className="mt-1 text-white/75">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-primary transition-colors">
            Tài khoản Affiliate
          </p>
          <h2 className="mt-2 text-2xl font-bold text-foreground dark:text-slate-50 transition-colors">
            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản mới"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-foreground/70 dark:text-slate-400 transition-colors">
            Dùng Gmail để đồng bộ hồ sơ, ví và dữ liệu affiliate của bạn.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-lg border border-brand-line bg-brand-soft p-1 dark:border-slate-800 dark:bg-slate-900 transition-colors">
          <button
            className={`min-h-11 cursor-pointer rounded-md px-3 py-2 text-sm font-bold transition ${
              mode === "login"
                ? "bg-background text-brand-primary shadow-sm dark:bg-slate-950"
                : "text-foreground/60 hover:text-brand-accent dark:text-slate-400"
            }`}
            type="button"
            onClick={() => setMode("login")}
          >
            Đăng nhập
          </button>
          <button
            className={`min-h-11 cursor-pointer rounded-md px-3 py-2 text-sm font-bold transition ${
              mode === "register"
                ? "bg-background text-brand-primary shadow-sm dark:bg-slate-950"
                : "text-foreground/60 hover:text-brand-accent dark:text-slate-400"
            }`}
            type="button"
            onClick={() => setMode("register")}
          >
            Đăng ký
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" && (
            <Field label="Họ tên">
              <input
                className={inputClassName}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nguyễn Văn Vũ"
                autoComplete="name"
                required
              />
            </Field>
          )}

          <Field label="Gmail">
            <input
              className={inputClassName}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@gmail.com"
              autoComplete="email"
              required
            />
          </Field>

          <Field label="Mật khẩu">
            <input
              className={inputClassName}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Nhập mật khẩu"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
            />
          </Field>

          {error && (
            <div
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            className="min-h-11 w-full cursor-pointer rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/25 disabled:cursor-not-allowed disabled:bg-brand-primary/50"
            disabled={loading}
          >
            {loading
              ? "Đang xử lý..."
              : mode === "login"
                ? "Đăng nhập"
                : "Đăng ký"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground/80 dark:text-slate-300 transition-colors">
        {label}
      </span>
      {children}
    </label>
  );
}
