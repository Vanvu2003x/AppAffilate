"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { login, register } from "@/lib/api";

type AuthMode = "login" | "register";

const inputClassName =
  "mt-1 min-h-11 w-full rounded-lg border border-[#ead6c9] bg-white px-3 py-2 text-[#3a312b] outline-none transition focus:border-[#df7542] focus:ring-2 focus:ring-[#df7542]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:border-[#df7542]";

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
    <section className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border border-[#f0ded3] bg-white shadow-[0_12px_36px_rgba(223,117,66,0.07)] dark:border-slate-800 dark:bg-slate-950 md:grid-cols-[1fr_420px]">
      <div className="hidden bg-[#c65f2f] p-8 text-white md:flex md:flex-col md:justify-between">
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
          <p className="text-xs font-bold uppercase tracking-wide text-[#df7542]">
            Tài khoản Affiliate
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#3a312b] dark:text-slate-50">
            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản mới"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#6f625b] dark:text-slate-400">
            Dùng Gmail để đồng bộ hồ sơ, ví và dữ liệu affiliate của bạn.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-lg border border-[#ead6c9] bg-[#fff8f2] p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            className={`min-h-11 cursor-pointer rounded-md px-3 py-2 text-sm font-bold transition ${
              mode === "login"
                ? "bg-white text-[#df7542] shadow-sm dark:bg-slate-950"
                : "text-[#7b6b62] hover:text-[#c65f2f] dark:text-slate-400"
            }`}
            type="button"
            onClick={() => setMode("login")}
          >
            Đăng nhập
          </button>
          <button
            className={`min-h-11 cursor-pointer rounded-md px-3 py-2 text-sm font-bold transition ${
              mode === "register"
                ? "bg-white text-[#df7542] shadow-sm dark:bg-slate-950"
                : "text-[#7b6b62] hover:text-[#c65f2f] dark:text-slate-400"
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
            className="min-h-11 w-full cursor-pointer rounded-lg bg-[#df7542] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#ca6636] focus:outline-none focus:ring-2 focus:ring-[#df7542]/25 disabled:cursor-not-allowed disabled:bg-[#e8b69b]"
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
      <span className="text-sm font-semibold text-[#4a403a] dark:text-slate-300">
        {label}
      </span>
      {children}
    </label>
  );
}
