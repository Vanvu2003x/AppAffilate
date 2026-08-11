"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getCurrentProfile,
  Profile,
  getWallet,
  Wallet,
  getAssetUrl,
  logout as apiLogout,
} from "@/lib/api";
import { Wallet as WalletIcon } from "lucide-react";
import AvatarUpload from "./AvatarUpload";

export default function CurrentUserPanel() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // if (!getToken()) {
    //   router.replace("/login");
    //   return;
    // }

    Promise.all([getCurrentProfile(), getWallet()])
      .then(([profileResult, walletResult]) => {
        setProfile(profileResult.data);
        setWallet(walletResult.data);
      })
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Không tải được thông tin",
        ),
      )
      .finally(() => setLoading(false));
  }, [router]);

  async function logout() {
    try {
      await apiLogout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      window.location.href = "/login";
    }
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
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/40 transition-colors">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
          <svg
            className="h-8 w-8 text-red-600 dark:text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-bold text-red-800 dark:text-red-200">
          {error ? "Lỗi tải thông tin" : "Chưa đăng nhập"}
        </h3>
        <p className="mb-4 text-sm text-red-700 dark:text-red-300">
          {error || "Bạn cần đăng nhập để xem thông tin hồ sơ"}
        </p>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-primary px-6 py-2 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/25"
          href="/login"
        >
          Đăng nhập ngay
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AvatarUpload
        profile={profile}
        onUploaded={(updatedProfile) => setProfile(updatedProfile)}
      />

      <section className="overflow-hidden rounded-xl border border-brand-line bg-background shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
        <div className="flex flex-col gap-5 border-b border-brand-line/60 bg-brand-soft/50 p-5 dark:border-slate-800 dark:bg-slate-950 md:flex-row md:items-center md:justify-between transition-colors">
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-primary bg-cover bg-center text-xl font-bold text-white ring-2 ring-brand-soft transition-colors"
              style={
                profile.avatar && getAssetUrl(profile.avatar)
                  ? { backgroundImage: `url("${getAssetUrl(profile.avatar)}")` }
                  : undefined
              }
            >
              {!profile.avatar &&
                (profile.displayName || profile.fullName || profile.gmail)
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
              {wallet && (
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 dark:bg-emerald-950/40">
                  <WalletIcon
                    size={16}
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                  <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    Số dư: {wallet.currentBalance.toLocaleString("vi-VN")} VND
                  </span>
                </div>
              )}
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
          <Info
            label="Số điện thoại"
            value={profile.phone || "Chưa cập nhật"}
          />
          <Info label="Giới tính" value={profile.gender} />
          <Info label="Địa chỉ" value={profile.address || "Chưa cập nhật"} />
          <Info label="Mã giới thiệu" value={profile.referralCode} />
        </div>
      </section>
    </div>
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
