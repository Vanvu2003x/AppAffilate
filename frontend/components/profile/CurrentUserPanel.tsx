"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurrentProfile, Profile } from "@/lib/api";

export default function CurrentUserPanel() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // if (!getToken()) {
    //   router.replace("/login");
    //   return;
    // }

    getCurrentProfile()
      .then((result) => setProfile(result.data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Không tải được user"),
      )
      .finally(() => setLoading(false));
  }, [router]);

  function logout() {
    // clearToken();
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-brand-line bg-background p-6 dark:border-slate-800 dark:bg-slate-900 transition-colors">
        <div className="h-5 w-44 animate-pulse rounded bg-brand-soft dark:bg-slate-800" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              className="h-16 animate-pulse rounded bg-brand-soft/80 dark:bg-slate-800"
              key={index}
            />
          ))}
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/40 transition-colors">
        <p className="text-sm text-red-700 dark:text-red-300">
          {error || "Chưa đăng nhập"}
        </p>
        <Link
          className="mt-4 inline-flex text-sm font-semibold text-brand-primary"
          href="/login"
        >
          Về trang đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-brand-line bg-background shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
      <div className="flex flex-col gap-5 border-b border-brand-line/60 bg-brand-soft/50 p-5 dark:border-slate-800 dark:bg-slate-950 md:flex-row md:items-center md:justify-between transition-colors">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white ring-2 ring-brand-soft transition-colors">
            {(profile.displayName || profile.fullName || profile.gmail)
              .slice(0, 1)
              .toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground dark:text-slate-50 transition-colors">
              {profile.displayName || profile.fullName || "User"}
            </h2>
            <p className="text-sm text-foreground/70 dark:text-slate-400 transition-colors">
              {profile.gmail}
            </p>
          </div>
        </div>

        <button
          className="min-h-11 cursor-pointer rounded-lg border border-brand-line px-4 py-2 text-sm font-bold text-brand-primary transition hover:bg-brand-soft focus:outline-none focus:ring-2 focus:ring-brand-primary/20 dark:border-slate-700 dark:hover:bg-slate-900"
          onClick={logout}
          type="button"
        >
          Đăng xuất
        </button>
      </div>

      <div className="grid gap-3 p-5 md:grid-cols-2">
        <Info label="Profile ID" value={profile.id || "Chưa tạo"} />
        <Info label="User ID" value={profile.userId} />
        <Info label="Họ tên" value={profile.fullName || "Chưa cập nhật"} />
        <Info
          label="Tên hiển thị"
          value={profile.displayName || "Chưa cập nhật"}
        />
        <Info label="Số điện thoại" value={profile.phone || "Chưa cập nhật"} />
        <Info label="Giới tính" value={profile.gender} />
        <Info label="Địa chỉ" value={profile.address || "Chưa cập nhật"} />
        <Info label="Mã giới thiệu" value={profile.referralCode} />
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand-line bg-brand-soft px-4 py-3 dark:border-slate-800 dark:bg-slate-950 transition-colors">
      <p className="text-xs font-bold uppercase text-brand-primary transition-colors">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-semibold text-foreground dark:text-slate-100 transition-colors">
        {value}
      </p>
    </div>
  );
}
