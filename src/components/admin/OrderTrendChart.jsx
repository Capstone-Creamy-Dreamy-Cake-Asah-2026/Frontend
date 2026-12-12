import { useMemo } from "react";

// Gradasi palet Creamy Dreamy dari nilai tertinggi ke terendah
const CREAMY_BAR_STYLES = [
  {
    bar: "bg-[#6B1D2F]", // Tertinggi (Primary Maroon)
    badge: "bg-[#6B1D2F] text-white",
    label: "Tertinggi",
  },
  {
    bar: "bg-[#9E3B50]", // Tinggi (Deep Berry)
    badge: "bg-[#9E3B50] text-white",
    label: "Tinggi",
  },
  {
    bar: "bg-[#D9535E]", // Sedang (Rose Coral)
    badge: "bg-[#D9535E] text-white",
    label: "Sedang",
  },
  {
    bar: "bg-[#EEA3AC]", // Rendah (Soft Blush Pink)
    badge: "bg-[#FCE7E8] text-[#6B1D2F]",
    label: "Rendah",
  },
  {
    bar: "bg-[#F8D0D5]", // Terendah / 0 (Pale Cream Blush)
    badge: "bg-[#FFF7F8] text-[#9E3B50]",
    label: "Terendah",
  },
];

function getTierStyle(count, maxCount, minCount) {
  if (!count || count <= 0 || maxCount <= 0) {
    return CREAMY_BAR_STYLES[4];
  }
  if (maxCount === minCount) {
    return CREAMY_BAR_STYLES[0];
  }
  const ratio = (count - minCount) / (maxCount - minCount);
  if (ratio >= 0.8) return CREAMY_BAR_STYLES[0];
  if (ratio >= 0.55) return CREAMY_BAR_STYLES[1];
  if (ratio >= 0.3) return CREAMY_BAR_STYLES[2];
  if (ratio > 0) return CREAMY_BAR_STYLES[3];
  return CREAMY_BAR_STYLES[4];
}

export default function OrderTrendChart({ title = "Tren pesanan", range = "", days = [] }) {
  const { maxCount, minCount, totalOrders } = useMemo(() => {
    if (!days.length) return { maxCount: 0, minCount: 0, totalOrders: 0 };
    const counts = days.map((d) => Number(d.count ?? d.value ?? 0));
    const nonZero = counts.filter((c) => c > 0);
    return {
      maxCount: Math.max(...counts, 0),
      minCount: nonZero.length > 0 ? Math.min(...nonZero) : 0,
      totalOrders: counts.reduce((acc, c) => acc + c, 0),
    };
  }, [days]);

  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-primary bg-white p-4 lg:p-5">
      {/* Header Grafik */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl">
            {title}
          </h2>
          {range && (
            <p className="mt-0.5 text-xs text-primary/75">{range}</p>
          )}
        </div>

        {/* Legenda singkat palet tertinggi - terendah */}
        <div className="flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-primary">
          <span className="inline-flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-[#6B1D2F]" />
            Tertinggi
          </span>
          <span className="text-primary/30">•</span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-[#D9535E]" />
            Sedang
          </span>
          <span className="text-primary/30">•</span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-[#EEA3AC]" />
            Rendah
          </span>
        </div>
      </div>

      {/* Area Batang Grafik */}
      {days.length === 0 ? (
        <div className="flex h-44 items-center justify-center rounded-xl bg-surface/50 text-xs text-primary/70">
          Belum ada data tren pesanan pada rentang waktu ini.
        </div>
      ) : (
        <div
          className="grid h-48 items-end gap-2 pt-6 sm:gap-3"
          style={{
            gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
          }}
        >
          {days.map((item, index) => {
            const count = Number(item.count ?? item.value ?? 0);
            const heightPercent =
              maxCount > 0 ? Math.max(Math.round((count / maxCount) * 100), count > 0 ? 14 : 6) : 6;
            const style = getTierStyle(count, maxCount, minCount);
            const isHighest = count > 0 && count === maxCount;

            return (
              <div
                key={item.id ?? index}
                className="group flex h-full flex-col items-center justify-end gap-1.5"
              >
                {/* Angka jumlah pesanan di atas bar */}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold transition ${
                    isHighest
                      ? "bg-[#6B1D2F] text-white shadow-xs"
                      : "text-primary/85 group-hover:bg-surface"
                  }`}
                >
                  {count}
                </span>

                {/* Batang Bar */}
                <div className="flex h-32 w-full items-end justify-center">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    title={`${item.day || item.label}: ${count} pesanan`}
                    className={`w-full max-w-[38px] rounded-t-xl transition-all duration-300 group-hover:opacity-90 ${style.bar} ${
                      isHighest ? "ring-2 ring-[#6B1D2F]/25" : ""
                    }`}
                  />
                </div>

                {/* Label Hari */}
                <span
                  className={`text-xs ${
                    item.isCurrent
                      ? "font-extrabold text-primary underline decoration-accent decoration-2 underline-offset-4"
                      : "font-medium text-primary/80"
                  }`}
                >
                  {item.day || item.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer Total */}
      <div className="flex items-center justify-between border-t border-blush pt-2.5 text-xs text-primary/80">
        <span>Total pesanan periode ini</span>
        <span className="font-bold text-primary">{totalOrders} pesanan</span>
      </div>
    </article>
  );
}