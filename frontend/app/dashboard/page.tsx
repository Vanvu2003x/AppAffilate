import DashboardClient from "@/components/dashboard/DashboardClient";

export default function DashboardPage() {
  return (
    <div className="bg-[#fff8f2] dark:bg-slate-950">
      <div className="container mx-auto px-4 py-6 md:px-8">
        <div className="mb-4 rounded-xl border border-[#f0ded3] bg-white px-5 py-4 shadow-[0_8px_28px_rgba(223,117,66,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-bold uppercase tracking-wide text-[#df7542]">Affiliate Console</p>
          <h1 className="mt-1 text-2xl font-bold text-[#3a312b] dark:text-slate-50">
            Quản lý tài khoản và công cụ affiliate
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#6f625b] dark:text-slate-400">
            Theo dõi hồ sơ, ví, ngân hàng và tạo link affiliate trên cùng một màn hình.
          </p>
        </div>
        <DashboardClient />
      </div>
    </div>
  );
}
