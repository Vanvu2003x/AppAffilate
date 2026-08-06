"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AffiliateLinkResult,
  Bank,
  BankAccount,
  createAffiliateLink,
  createBankAccount,
  deleteBankAccount,
  getBankAccounts,
  getBanks,
  getCurrentProfile,
  getShopeeOffers,
  getWallet,
  ProductOffer,
  Profile,
  updateProfile,
  Wallet,
} from "@/lib/api";

const inputClassName =
  "mt-1 min-h-11 w-full rounded-lg border border-brand-line bg-background px-3 py-2 text-foreground outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:border-brand-primary";

const primaryButtonClassName =
  "min-h-11 cursor-pointer rounded-lg bg-brand-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/25 disabled:cursor-not-allowed disabled:bg-brand-primary/50";

const secondaryButtonClassName =
  "block min-h-11 rounded-lg border border-brand-line px-4 py-2.5 text-center text-sm font-bold text-brand-accent transition hover:bg-brand-soft focus:outline-none focus:ring-2 focus:ring-brand-primary/20 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900";

export default function DashboardClient() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const [profileResult, walletResult, bankResult, accountResult] =
        await Promise.all([
          getCurrentProfile(),
          getWallet(),
          getBanks(),
          getBankAccounts(),
        ]);

      setProfile(profileResult.data);
      setWallet(walletResult.data);
      setBanks(bankResult.data);
      setBankAccounts(accountResult.data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Không tải được dữ liệu";

      if (
        message.toLowerCase().includes("authentication") ||
        message.toLowerCase().includes("token")
      ) {
        router.replace("/login");
        return;
      }

      setMessage(message);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void Promise.resolve().then(loadData);
  }, [loadData]);

  const defaultBank = useMemo(
    () => bankAccounts.find((account) => account.isDefault),
    [bankAccounts],
  );

  if (loading) {
    return (
      <div className="grid gap-3 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <section
            className="rounded-xl border border-brand-line bg-background p-5 dark:border-slate-800 dark:bg-slate-900 transition-colors"
            key={index}
          >
            <div className="h-5 w-32 animate-pulse rounded bg-brand-soft dark:bg-slate-800" />
            <div className="mt-5 space-y-3">
              <div className="h-4 animate-pulse rounded bg-brand-soft/80 dark:bg-slate-800" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-brand-soft/80 dark:bg-slate-800" />
              <div className="h-10 animate-pulse rounded bg-brand-soft/80 dark:bg-slate-800" />
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {message && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {message}
        </div>
      )}

      <section className="grid gap-3 lg:grid-cols-4">
        <Panel
          className="lg:col-span-2"
          title="Tài khoản"
          description="Thông tin đăng nhập, mã giới thiệu và ngân hàng mặc định."
        >
          <p className="text-xl font-bold text-foreground dark:text-slate-50 transition-colors">
            {profile?.displayName || profile?.fullName || "User"}
          </p>
          <p className="mt-1 text-sm text-foreground/70 dark:text-slate-400 transition-colors">
            {profile?.gmail}
          </p>
          <div className="mt-4 grid gap-2 border-t border-brand-line/60 pt-4 text-sm dark:border-slate-800 transition-colors">
            <Row label="User ID" value={profile?.userId || "-"} />
            <Row label="Mã giới thiệu" value={profile?.referralCode || "-"} />
            <Row
              label="Ngân hàng mặc định"
              value={
                defaultBank?.bankShortName || defaultBank?.bankName || "Chưa có"
              }
            />
          </div>
        </Panel>

        <Metric
          label="Số dư hiện tại"
          value={formatVnd(wallet?.currentBalance || 0)}
        />
        <Metric
          label="Tổng tiền đã nhận"
          value={formatVnd(wallet?.totalReceived || 0)}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <AffiliateTool />
          <ProfileForm profile={profile} onSaved={loadData} />
          <BankAccountTool
            banks={banks}
            accounts={bankAccounts}
            onChanged={loadData}
          />
        </div>
        <div className="space-y-4">
          <Panel
            title="Công cụ nhanh"
            description="Các lối tắt thường dùng trong hệ thống."
          >
            <div className="grid gap-2">
              <Link className={secondaryButtonClassName} href="/me">
                Xem hồ sơ
              </Link>
              <a
                className={secondaryButtonClassName}
                href="https://testaff.serveblog.net/api/docs"
                target="_blank"
              >
                Mở Swagger
              </a>
            </div>
          </Panel>
          <Metric
            label="Tổng tiền đã rút"
            value={formatVnd(wallet?.totalWithdrawn || 0)}
          />
          <ShopeeOfferTool />
        </div>
      </section>
    </div>
  );
}

function ProfileForm({
  profile,
  onSaved,
}: {
  profile: Profile | null;
  onSaved: () => void;
}) {
  const [fullName, setFullName] = useState(profile?.fullName || "");
  const [displayName, setDisplayName] = useState(profile?.displayName || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [dob, setDob] = useState(profile?.dob?.slice(0, 10) || "");
  const [gender, setGender] = useState(profile?.gender || "PRIVATE");
  const [address, setAddress] = useState(profile?.address || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await updateProfile({
        fullName,
        displayName,
        phone,
        dob,
        gender,
        address,
        bio,
      } as Partial<Profile>);
      setMessage("Đã lưu hồ sơ");
      onSaved();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Không lưu được hồ sơ",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Panel
      title="Cập nhật hồ sơ"
      description="Gmail lấy theo tài khoản đăng nhập. Phần đổi Gmail sẽ làm ở bước sau."
    >
      <form className="grid gap-4 md:grid-cols-2" onSubmit={submit}>
        <Input label="Họ tên" value={fullName} onChange={setFullName} />
        <Input
          label="Tên hiển thị"
          value={displayName}
          onChange={setDisplayName}
        />
        <Input label="Số điện thoại" value={phone} onChange={setPhone} />
        <Input label="Ngày sinh" type="date" value={dob} onChange={setDob} />
        <label className="block">
          <span className="text-sm font-semibold text-foreground/80 dark:text-slate-300 transition-colors">
            Giới tính
          </span>
          <select
            className={inputClassName}
            value={gender}
            onChange={(event) => setGender(event.target.value)}
          >
            <option value="MALE">Nam</option>
            <option value="FEMALE">Nữ</option>
            <option value="OTHER">Khác</option>
            <option value="PRIVATE">Không tiết lộ</option>
          </select>
        </label>
        <Input label="Địa chỉ" value={address} onChange={setAddress} />
        <label className="block md:col-span-2">
          <span className="text-sm font-semibold text-foreground/80 dark:text-slate-300 transition-colors">
            Bio
          </span>
          <textarea
            className={`${inputClassName} min-h-24`}
            value={bio}
            onChange={(event) => setBio(event.target.value)}
          />
        </label>
        <div className="flex items-center gap-3 md:col-span-2">
          <button className={primaryButtonClassName} disabled={saving}>
            {saving ? "Đang lưu..." : "Lưu hồ sơ"}
          </button>
          {message && (
            <span className="text-sm text-foreground/70 dark:text-slate-400 transition-colors">
              {message}
            </span>
          )}
        </div>
      </form>
    </Panel>
  );
}

function AffiliateTool() {
  const [originUrl, setOriginUrl] = useState("");
  const [result, setResult] = useState<AffiliateLinkResult | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setResult(null);

    try {
      const response = await createAffiliateLink(originUrl);
      setResult(response.data);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Không tạo được link affiliate",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Panel
      title="Tạo link affiliate Shopee"
      description="Dán link Shopee gốc để nhận link affiliate dùng ngay."
    >
      <form className="grid gap-3 md:grid-cols-[1fr_auto]" onSubmit={submit}>
        <input
          className={inputClassName}
          value={originUrl}
          onChange={(event) => setOriginUrl(event.target.value)}
          placeholder="https://shopee.vn/..."
          required
        />
        <button className={primaryButtonClassName} disabled={loading}>
          {loading ? "Đang tạo..." : "Tạo link"}
        </button>
      </form>
      {message && (
        <p className="mt-3 text-sm text-red-600 dark:text-red-300">{message}</p>
      )}
      {result && (
        <div className="mt-4 rounded-lg border border-brand-line bg-brand-soft p-4 dark:border-slate-800 dark:bg-slate-950/40 transition-colors">
          <p className="text-xs font-bold uppercase text-brand-accent transition-colors">
            Affiliate URL
          </p>
          <a
            className="mt-1 block break-all text-sm font-bold text-foreground dark:text-slate-100 transition-colors"
            href={result.affiliateUrl}
            target="_blank"
          >
            {result.affiliateUrl}
          </a>
          <p className="mt-2 text-sm text-foreground/80 dark:text-slate-300 transition-colors">
            Hoa hồng hiển thị: {result.commission?.displayed.rate ?? "-"}% /{" "}
            {formatVnd(result.commission?.displayed.amount || 0)}
          </p>
        </div>
      )}
    </Panel>
  );
}

function BankAccountTool({
  banks,
  accounts,
  onChanged,
}: {
  banks: Bank[];
  accounts: BankAccount[];
  onChanged: () => void;
}) {
  const [bankCode, setBankCode] = useState(banks[0]?.code || "");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [message, setMessage] = useState("");
  const selectedBankCode = bankCode || banks[0]?.code || "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      await createBankAccount({
        bankCode: selectedBankCode,
        accountNumber,
        accountName,
        isDefault: accounts.length === 0,
      });
      setAccountNumber("");
      setAccountName("");
      setMessage("Đã thêm tài khoản ngân hàng");
      onChanged();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Không thêm được ngân hàng",
      );
    }
  }

  async function remove(id: string) {
    await deleteBankAccount(id);
    onChanged();
  }

  return (
    <Panel
      title="Tài khoản ngân hàng"
      description="Danh sách ngân hàng lấy từ VietQR và gắn với user đang đăng nhập."
    >
      <form className="grid gap-3 md:grid-cols-4" onSubmit={submit}>
        <label className="block">
          <span className="text-sm font-semibold text-foreground/80 dark:text-slate-300 transition-colors">
            Ngân hàng
          </span>
          <select
            className={inputClassName}
            value={selectedBankCode}
            onChange={(event) => setBankCode(event.target.value)}
          >
            {banks.map((bank) => (
              <option key={bank.code} value={bank.code}>
                {bank.shortName || bank.code}
              </option>
            ))}
          </select>
        </label>
        <Input
          label="Số tài khoản"
          value={accountNumber}
          onChange={setAccountNumber}
        />
        <Input
          label="Tên chủ tài khoản"
          value={accountName}
          onChange={setAccountName}
        />
        <button className={`${primaryButtonClassName} md:mt-6`}>Thêm</button>
      </form>
      {message && (
        <p className="mt-3 text-sm text-foreground/70 dark:text-slate-400 transition-colors">
          {message}
        </p>
      )}
      <div className="mt-4 overflow-hidden rounded-lg border border-brand-line dark:border-slate-800 transition-colors">
        {accounts.length === 0 && (
          <div className="px-3 py-4 text-sm text-foreground/70 dark:text-slate-400 transition-colors">
            Chưa có tài khoản ngân hàng. Thêm tài khoản đầu tiên để sẵn sàng rút
            tiền.
          </div>
        )}
        {accounts.map((account) => (
          <div
            key={account.id}
            className="flex items-center justify-between gap-3 border-b border-brand-line/60 px-3 py-3 last:border-b-0 dark:border-slate-800 transition-colors"
          >
            <div>
              <p className="font-semibold text-foreground dark:text-slate-100 transition-colors">
                {account.bankShortName || account.bankName} -{" "}
                {account.accountNumber}
              </p>
              <p className="text-sm text-foreground/70 dark:text-slate-400 transition-colors">
                {account.accountName}
              </p>
            </div>
            <button
              className="min-h-10 cursor-pointer rounded-lg px-3 text-sm font-semibold text-brand-primary transition hover:bg-brand-soft focus:outline-none focus:ring-2 focus:ring-brand-primary/20 dark:hover:bg-slate-900"
              onClick={() => remove(account.id)}
              type="button"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ShopeeOfferTool() {
  const [keyword, setKeyword] = useState("phone");
  const [offers, setOffers] = useState<ProductOffer[]>([]);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const result = await getShopeeOffers(keyword);
      setOffers(result.data.nodes || []);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Không lấy được sản phẩm Shopee",
      );
    }
  }

  return (
    <Panel
      title="Sản phẩm Shopee"
      description="Tìm offer khi Shopee API đã cấu hình."
    >
      <form className="grid gap-2 sm:grid-cols-[1fr_auto]" onSubmit={submit}>
        <input
          className={inputClassName}
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <button className={primaryButtonClassName}>Tìm</button>
      </form>
      {message && (
        <p className="mt-3 text-sm text-red-600 dark:text-red-300">{message}</p>
      )}
      <div className="mt-4 grid gap-2">
        {offers.length === 0 && (
          <div className="rounded-lg border border-dashed border-brand-line bg-brand-soft p-4 text-sm text-foreground/70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 transition-colors">
            Chưa có sản phẩm nào. Nhập từ khóa và bấm Tìm để thử.
          </div>
        )}
        {offers.map((offer, index) => (
          <div
            className="rounded-lg border border-brand-line bg-brand-soft p-3 dark:border-slate-800 dark:bg-slate-950 transition-colors"
            key={`${offer.itemId}-${index}`}
          >
            <p className="font-semibold text-foreground dark:text-slate-100 transition-colors">
              {offer.productName || "Sản phẩm"}
            </p>
            <p className="text-sm text-foreground/70 dark:text-slate-400 transition-colors">
              {offer.shopName}
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-primary transition-colors">
              HH hiển thị: {offer.commission?.displayed.rate ?? "-"}%
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Panel({
  title,
  description,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-brand-line bg-background shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors ${className}`}
    >
      <div className="border-b border-brand-line/60 px-5 py-4 dark:border-slate-800 transition-colors">
        <h2 className="text-base font-bold text-foreground dark:text-slate-50 transition-colors">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm leading-6 text-foreground/70 dark:text-slate-400 transition-colors">
            {description}
          </p>
        )}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <section className="rounded-xl border border-brand-line bg-background p-5 shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
      <p className="text-sm font-medium text-foreground/70 dark:text-slate-400 transition-colors">
        {label}
      </p>
      <p className="mt-3 text-2xl font-bold text-brand-primary transition-colors">
        {value}
      </p>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground/80 dark:text-slate-300 transition-colors">
        {label}
      </span>
      <input
        className={inputClassName}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-foreground/70 dark:text-slate-400 transition-colors">
        {label}
      </span>
      <span className="break-all text-right font-semibold text-foreground dark:text-slate-100 transition-colors">
        {value}
      </span>
    </div>
  );
}

function formatVnd(value: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(value);
}
