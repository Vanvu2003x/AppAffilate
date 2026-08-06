import Image from "next/image";
import Link from "next/link";

const platforms = [
  { name: "Shopee", logo: "/images/lgsp3d.png", color: "#ee4d2d" },
  { name: "Lazada", label: "◆ Lazada", color: "#1b1464" },
  { name: "Tiki", label: "TIKI", color: "#1688e8" },
  { name: "TikTok Shop", logo: "/images/logott3d.png", color: "#111111" },
  { name: "Sendo", label: "Sendo", color: "#e3262e" },
];

export default function EcommerceGrid() {
  return (
    <section
      id="ecommerce"
      className="mt-4 rounded-xl border border-brand-line bg-background px-4 py-5 shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 sm:mt-5 sm:px-7 sm:py-7 md:px-9 transition-colors"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase text-brand-primary sm:text-xs transition-colors">
            Đối tác
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-brand-accent dark:text-white sm:mt-1.5 sm:text-2xl transition-colors">
            Sàn thương mại điện tử
          </h2>
          <p className="mt-1 text-[13px] text-foreground/70 dark:text-slate-400 sm:text-sm transition-colors">
            Liên kết với các sàn uy tín - Mua sắm đa dạng - Chiết khấu hấp dẫn
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex min-h-11 items-center justify-center gap-4 rounded-lg border border-brand-line px-4 text-[13px] font-bold text-brand-accent hover:bg-brand-soft dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:min-h-12 sm:gap-5 sm:px-5 sm:text-sm transition-colors"
        >
          Xem tất cả sàn
          <span className="text-lg font-light sm:text-xl">→</span>
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3 md:grid-cols-3 xl:grid-cols-6">
        {platforms.map((platform) => (
          <Link
            href="/dashboard"
            key={platform.name}
            className="flex min-h-20 items-center justify-center rounded-lg border border-brand-line bg-background px-3 hover:border-brand-primary hover:bg-brand-soft dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-700 sm:min-h-24 sm:px-4 transition-colors"
            style={{ color: platform.color }}
          >
            {platform.logo ? (
              <Image
                alt={platform.name}
                className="mr-1.5 h-8 w-8 object-contain sm:mr-2 sm:h-10 sm:w-10"
                height={42}
                src={platform.logo}
                width={42}
              />
            ) : null}
            <span className="text-base font-bold sm:text-xl">
              {platform.label ?? platform.name}
            </span>
          </Link>
        ))}

        <Link
          href="/dashboard"
          className="flex min-h-20 items-center justify-center gap-2 rounded-lg border border-brand-line bg-background px-3 text-[13px] font-semibold text-brand-accent hover:border-brand-primary hover:bg-brand-soft dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:border-slate-700 sm:min-h-24 sm:gap-3 sm:px-4 sm:text-sm transition-colors"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-base sm:h-6 sm:w-6 sm:text-lg">
            +
          </span>
          và nhiều sàn khác
        </Link>
      </div>
    </section>
  );
}
