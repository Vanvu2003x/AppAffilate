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
      <div className="rounded-xl border border-[#f0ded3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="h-5 w-44 animate-pulse rounded bg-[#fff0e7] dark:bg-slate-800" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              className="h-16 animate-pulse rounded bg-[#fff4ed] dark:bg-slate-800"
              key={index}
            />
          ))}
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/40">
        <p className="text-sm text-red-700 dark:text-red-300">
          {error || "Chưa đăng nhập"}
        </p>
        <Link
          className="mt-4 inline-flex text-sm font-semibold text-[#df7542]"
          href="/login"
        >
          Về trang đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-[#f0ded3] bg-white shadow-[0_8px_28px_rgba(223,117,66,0.04)] dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-5 border-b border-[#f5e5da] bg-[#fff8f2] p-5 dark:border-slate-800 dark:bg-slate-950 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#df7542] text-xl font-bold text-white ring-2 ring-[#ffd9c3]">
            {(profile.displayName || profile.fullName || profile.gmail)
              .slice(0, 1)
              .toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#3a312b] dark:text-slate-50">
              {profile.displayName || profile.fullName || "User"}
            </h2>
            <p className="text-sm text-[#7b6b62] dark:text-slate-400">
              {profile.gmail}
            </p>
          </div>
        </div>

        <button
          className="min-h-11 cursor-pointer rounded-lg border border-[#efc6ad] px-4 py-2 text-sm font-bold text-[#df7542] transition hover:bg-[#fff4ed] focus:outline-none focus:ring-2 focus:ring-[#df7542]/20 dark:border-slate-700 dark:hover:bg-slate-900"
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
    <div className="rounded-lg border border-[#f0ded3] bg-[#fff8f2] px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
      <p className="text-xs font-bold uppercase text-[#df7542]">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-[#3a312b] dark:text-slate-100">
        {value}
      </p>
    </div>
  );
}
