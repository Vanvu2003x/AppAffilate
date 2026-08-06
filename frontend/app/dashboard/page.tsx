import DashboardClient from "@/components/dashboard/DashboardClient";

export default function DashboardPage() {
  return (
    <div className="bg-background dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 py-6 md:px-8">
        <div className="mb-4 rounded-xl border border-brand-line bg-background px-5 py-4 shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-primary transition-colors">
            Affiliate Console
          </p>
          <h1 className="mt-1 text-2xl font-bold text-foreground dark:text-slate-50 transition-colors">
            Quản lý tài khoản và công cụ affiliate
          </h1>
          <p className="mt-2 text-sm leading-6 text-foreground/70 dark:text-slate-400 transition-colors">
            Theo dõi hồ sơ, ví, ngân hàng và tạo link affiliate trên cùng một
            màn hình.
          </p>
        </div>
        <DashboardClient />
      </div>
    </div>
  );
}
