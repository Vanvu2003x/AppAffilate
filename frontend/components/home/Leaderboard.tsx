const leaderboardData = [
  { rank: 1, id: "2378", points: "178,642", reward: "1,024,811 đ" },
  { rank: 2, id: "TRU462", points: "132,814", reward: "812,734 đ" },
  { rank: 3, id: "11244", points: "104,574", reward: "582,519 đ" },
  { rank: 4, id: "SU578", points: "99,284", reward: "452,307 đ" },
  { rank: 5, id: "TU98", points: "83,560", reward: "327,806 đ" },
  { rank: 6, id: "TE178", points: "76,179", reward: "199,575 đ" },
  { rank: 7, id: "21170", points: "56,159", reward: "128,833 đ" },
  { rank: 8, id: "29150", points: "39,136", reward: "126,833 đ" },
  { rank: 9, id: "2X264", points: "17,151", reward: "75,151 đ" },
  { rank: 10, id: "ZB041", points: "10,401", reward: "34,177 đ" },
];

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14m-6-6 6 6-6 6"
      />
    </svg>
  );
}

export default function Leaderboard() {
  return (
    <section className="mt-4 sm:mt-6">
      <div className="mb-3 flex items-center justify-between rounded-xl border border-brand-line bg-background px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:mb-4 sm:px-5 sm:py-4 transition-colors">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-brand-primary sm:text-xs transition-colors">
            Top user
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-foreground dark:text-slate-50 sm:mt-1 sm:text-xl transition-colors">
            Bảng xếp hạng
          </h2>
        </div>
        <button className="flex min-h-9 items-center gap-1 rounded-lg border border-brand-line px-3 py-1.5 text-[13px] font-bold text-brand-primary transition-colors hover:bg-brand-soft dark:border-slate-700 dark:hover:bg-slate-900 sm:min-h-10 sm:px-4 sm:py-2 sm:text-sm">
          Xem tất cả <ArrowIcon />
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-brand-line bg-background dark:border-slate-800 dark:bg-slate-900 transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left sm:min-w-[620px]">
            <thead>
              <tr className="border-b border-brand-line bg-brand-soft text-[13px] text-foreground/80 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 sm:text-sm transition-colors">
                <th className="px-3 py-2.5 font-bold sm:px-5 sm:py-3">Hạng</th>
                <th className="px-3 py-2.5 font-bold sm:px-5 sm:py-3">
                  User ID
                </th>
                <th className="px-3 py-2.5 text-right font-bold sm:px-5 sm:py-3">
                  Điểm
                </th>
                <th className="px-3 py-2.5 text-right font-bold sm:px-5 sm:py-3">
                  Thưởng
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px] text-foreground/80 dark:text-slate-300 sm:text-sm transition-colors">
              {leaderboardData.map((item) => (
                <tr
                  key={item.rank}
                  className="border-b border-brand-line/60 last:border-b-0 hover:bg-brand-soft dark:border-slate-800 dark:hover:bg-slate-950 transition-colors"
                >
                  <td className="px-3 py-2.5 sm:px-5 sm:py-3">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold sm:h-7 sm:w-7 sm:text-sm transition-colors ${
                        item.rank <= 3
                          ? "bg-brand-primary text-white"
                          : "bg-brand-soft text-brand-accent dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {item.rank}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 font-bold text-foreground dark:text-slate-50 sm:px-5 sm:py-3 transition-colors">
                    {item.id}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums sm:px-5 sm:py-3">
                    {item.points}
                  </td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums text-brand-primary sm:px-5 sm:py-3 transition-colors">
                    {item.reward}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
