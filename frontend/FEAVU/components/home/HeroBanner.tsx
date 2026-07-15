import Image from "next/image";
import Link from "next/link";

function Icon({
  type,
  className = "h-5 w-5",
}: {
  type: "link" | "shield" | "wallet" | "receipt";
  className?: string;
}) {
  if (type === "shield") {
    return (
      <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.7 4 6v5.7c0 5 3.4 8.6 8 9.7 4.6-1.1 8-4.7 8-9.7V6l-8-3.3Zm3.7 7.1-4.3 5a1 1 0 0 1-1.5.1l-2.3-2.2 1.4-1.4 1.5 1.4 3.7-4.2 1.5 1.3Z" />
      </svg>
    );
  }

  if (type === "wallet") {
    return (
      <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M4 5h14a2 2 0 0 1 2 2v2h-5a3 3 0 0 0 0 6h5v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm11 6h7v2h-7a1 1 0 0 1 0-2Z" />
      </svg>
    );
  }

  if (type === "receipt") {
    return (
      <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 2h12v13.5a4 4 0 1 1-4-4h2V5H8v14h4v2H6V2Zm9 13.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM10 7h4v2h-4V7Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        d="m9.5 14.5 5-5M7.3 17.7l-1 .9a3.3 3.3 0 0 1-4.7-4.7l3.6-3.6A3.3 3.3 0 0 1 10 10m4-4a3.3 3.3 0 0 1 4.8-.3 3.3 3.3 0 0 1-.1 4.7L15 14a3.3 3.3 0 0 1-4.7 0"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 text-[#a3a99e]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
    </svg>
  );
}

const benefits = [
  {
    icon: "link" as const,
    label: "Dán link nhanh",
    description: "Sao chép và dán link sản phẩm chỉ trong vài giây.",
  },
  {
    icon: "receipt" as const,
    label: "Theo dõi minh bạch",
    description: "Kiểm tra trạng thái đơn và khoản chiết khấu dễ dàng.",
  },
  {
    icon: "wallet" as const,
    label: "Rút tiền thuận tiện",
    description: "Rút số dư chiết khấu về tài khoản ngân hàng.",
  },
];

export default function HeroBanner() {
  return (
    <section className="grid gap-4 sm:gap-5 lg:grid-cols-[1.16fr_0.84fr]">
      {/* Left hero card */}
      <div className="relative overflow-hidden rounded-xl border border-[#f0ded3] bg-[#fff8f2] p-5 shadow-[0_8px_30px_rgba(223,117,66,0.05)] dark:border-slate-800 dark:bg-slate-900/60 sm:min-h-[420px] sm:p-7 sm:pb-24 lg:min-h-[480px] lg:p-8 lg:pb-24">
        <div className="relative z-10 max-w-[540px]">
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#fff0e7] px-2.5 py-1 text-[9px] font-bold uppercase text-[#c65f2f] dark:bg-amber-950/40 dark:text-amber-400 sm:px-4 sm:py-2 sm:text-xs">
            <Icon type="link" className="h-3 w-3 sm:h-4 sm:w-4" />
            Nền tảng chiết khấu mua sắm
          </div>

          <h1 className="mt-3 text-[18px] font-extrabold leading-[1.2] text-[#c65f2f] pr-[90px] dark:text-slate-100 sm:mt-5 sm:text-[36px] sm:pr-0 md:text-[40px] lg:text-[46px] lg:leading-[1.14]">
            Dán link mua hàng,
            <br />
            nhận ngay chiết khấu
          </h1>

          <p className="mt-2 max-w-[500px] text-[11px] leading-[1.6] text-[#52605b] pr-[90px] dark:text-slate-400 sm:mt-3 sm:text-base sm:pr-0">
            Chỉ cần dán link sản phẩm, tạo liên kết mua hàng và mua sắm như bình thường.
            Khi đơn hàng được xác nhận thành công, tiền chiết khấu sẽ được cộng về tài khoản
            của bạn.
          </p>

          <div className="mt-4 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
            <Link
              href="/dashboard"
              className="inline-flex min-h-9 items-center gap-2 rounded-xl bg-[#df7542] px-4 text-[12px] font-bold text-white shadow-[0_8px_20px_rgba(223,117,66,0.18)] hover:bg-[#ca6636] focus:outline-none focus:ring-2 focus:ring-[#df7542]/30 whitespace-nowrap sm:min-h-12 sm:gap-3 sm:px-6 sm:text-base"
            >
              <Icon type="link" />
              Dán link ngay
              <span className="ml-1 text-2xl font-light">→</span>
            </Link>
            <Link
              href="#"
              className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-[#efc6ad] bg-white px-4 text-[12px] font-bold text-[#c65f2f] hover:bg-[#fff4ed] focus:outline-none whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 sm:min-h-12 sm:px-6 sm:text-base"
            >
              Hướng dẫn
            </Link>
          </div>
        </div>

        {/* Hero illustration - visible on all screens, size adjusted progressively */}
        <div className="pointer-events-none absolute right-0 top-8 h-[130px] w-[120px] sm:h-[240px] sm:w-[220px] sm:top-2 md:h-[280px] md:w-[260px] md:top-4 lg:h-[320px] lg:w-[300px] lg:top-0 xl:h-[360px] xl:w-[340px] xl:-top-6 2xl:h-[390px] 2xl:w-[380px] 2xl:-top-8">
          <Image
            alt="Minh họa mua sắm nhận chiết khấu"
            className="h-full w-full object-contain"
            height={1269}
            priority
            src="/images/hero-shopping-cutout-v2.png"
            width={1269}
          />
        </div>

        {/* Bottom trust badges - normal flow on mobile, absolute on sm+ */}
        <div className="mt-5 grid grid-cols-1 divide-y divide-[#efd9cb] rounded-lg bg-[#fff3eb]/90 px-3 py-1.5 text-[13px] text-[#9a542f] dark:divide-slate-800 dark:bg-slate-950/90 dark:text-slate-300 dark:border dark:border-slate-800/60 sm:absolute sm:inset-x-7 sm:bottom-6 sm:mt-0 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-2 sm:py-2.5 sm:text-sm">
          <div className="flex items-center justify-between gap-3 py-2 sm:justify-center">
            <div className="flex items-center gap-2 sm:gap-3">
              <Icon type="shield" className="h-4 w-4 text-[#df7542] dark:text-amber-400 sm:h-5 sm:w-5" />
              <span>Mua hàng an toàn</span>
            </div>
            <span className="sm:hidden"><ChevronRight /></span>
          </div>
          <div className="flex items-center justify-between gap-3 py-2 sm:justify-center">
            <div className="flex items-center gap-2 sm:gap-3">
              <svg className="h-4 w-4 text-[#df7542] dark:text-amber-400 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8H4v-8a2 2 0 0 1 2-2h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" />
              </svg>
              <span>Chiết khấu minh bạch</span>
            </div>
            <span className="sm:hidden"><ChevronRight /></span>
          </div>
          <div className="flex items-center justify-between gap-3 py-2 sm:justify-center">
            <div className="flex items-center gap-2 sm:gap-3">
              <Icon type="wallet" className="h-4 w-4 text-[#df7542] dark:text-amber-400 sm:h-5 sm:w-5" />
              <span>Rút tiền dễ dàng</span>
            </div>
            <span className="sm:hidden"><ChevronRight /></span>
          </div>
        </div>
      </div>

      {/* Right info card - hidden on mobile, visible on tablet+ */}
      <div className="hidden flex-col rounded-xl border border-[#e7e6df] bg-white p-5 shadow-[0_8px_30px_rgba(41,68,58,0.04)] dark:border-slate-800 dark:bg-slate-900 sm:flex sm:p-7 lg:min-h-[440px]">
        <p className="text-xs font-bold text-[#df7542] dark:text-amber-400 sm:text-base">Mua sắm thông minh</p>

        <h2 className="mt-1 text-[20px] font-extrabold leading-[1.24] text-[#202b3b] dark:text-white sm:mt-2 sm:text-[28px] md:text-[32px]">
          Mua hàng như thường,
          <br />
          nhận tiền về tài khoản
        </h2>

        <p className="mt-1 max-w-lg text-[12px] leading-[1.7] text-[#5e6872] dark:text-slate-300 sm:mt-2 sm:text-base">
          Theo dõi đơn hàng, tiền chiết khấu chờ duyệt và số dư có thể rút ngay trên hệ
          thống.
        </p>

        <div className="my-3 h-px bg-[#e8e5df] dark:bg-slate-800 sm:my-4" />

        <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
          {benefits.map((item, index) => (
            <div
              className="flex items-center gap-3 rounded-xl border border-[#e9e5de] px-3.5 py-3 dark:border-slate-800 dark:bg-slate-950/40 sm:flex-col sm:items-center sm:text-center"
              key={item.label}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14 ${
                  index === 2
                    ? "bg-[#fff0e7] text-[#df7542] dark:bg-amber-950/30 dark:text-amber-400"
                    : "bg-[#fff0e7] text-[#df7542] dark:bg-amber-950/30 dark:text-amber-400"
                }`}
              >
                <Icon type={item.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="flex flex-1 items-center justify-between sm:flex-col sm:justify-start">
                <div>
                  <h3 className="text-[13px] font-bold leading-5 text-[#24312d] dark:text-white sm:mt-3 sm:text-sm sm:leading-6">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-[1.5] text-[#5f6965] dark:text-slate-400 sm:mt-2 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>
                </div>
                <span className="sm:hidden"><ChevronRight /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
