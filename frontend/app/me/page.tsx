import CurrentUserPanel from "@/components/profile/CurrentUserPanel";

export default function MePage() {
  return (
    <div className="bg-background dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 py-6 md:px-8">
        <div className="mb-4 rounded-xl border border-brand-line bg-background px-5 py-4 shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-primary transition-colors">
            Hồ sơ
          </p>
          <h1 className="mt-1 text-2xl font-bold text-foreground dark:text-slate-50 transition-colors">
            Tài khoản hiện tại
          </h1>
        </div>
        <CurrentUserPanel />
      </div>
    </div>
  );
}
