const SLICE_COLORS = [
  "#7A2D33", // Primary Burgundy (urutan 1)
  "#D9535E", // Coral Red (urutan 2)
  "#FCE7E8", // Soft Blush (urutan 3)
];

export default function FavoriteCakesChart({ title, items = [] }) {
  const summary = items
    .map(({ name, percent }) => `${name} ${percent}%`)
    .join(", ");
  const totalPercent = items.reduce(
    (sum, item) => sum + (Number(item.percent) || 0),
    0,
  );

  // Susun gradient stops dinamis berdasarkan persentase tiap item
  const buildPieGradient = () => {
    if (!items.length || totalPercent <= 0) {
      return "conic-gradient(#F3E5E6 0% 100%)";
    }

    let currentPercent = 0;
    const stops = items.map((item, idx) => {
      const value = Number(item.percent) || 0;
      const start = currentPercent;
      // Pastikan item terakhir menutup penuh sampai 100% (mengatasi selisih pembulatan seperti 33+33+33=99)
      const end =
        idx === items.length - 1 ? 100 : Math.min(100, currentPercent + value);
      currentPercent = end;
      const color = item.color || SLICE_COLORS[idx % SLICE_COLORS.length];
      return `${color} ${start}% ${end}%`;
    });

    return `conic-gradient(${stops.join(", ")})`;
  };

  return (
    <section className="flex min-w-0 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:rounded-xl lg:p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 lg:gap-[5px] lg:px-4">
        <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">
          {title}
        </h2>

        <div className="flex flex-col items-center gap-y-2.5 lg:flex-row lg:flex-wrap lg:gap-x-[29px] lg:gap-y-4">
          {/* Pie Chart Dinamis */}
          <div
            role="img"
            aria-label={
              items.length > 0
                ? `Diagram lingkaran custom favorit: ${summary}`
                : "Belum ada data pesanan kue"
            }
            style={{ background: buildPieGradient() }}
            className="size-40 shrink-0 rounded-full transition-all duration-500 lg:size-[199px]"
          />

          {items.length === 0 ? (
            <p className="text-sm text-primary/70">
              Belum ada data pesanan pada periode ini.
            </p>
          ) : (
            <ul className="admin-stagger flex w-full flex-col justify-center gap-2.5 lg:w-auto lg:min-w-[220px] lg:flex-1 lg:gap-4">
              {items.map(({ name, orders, percent, chipClass }) => (
                <li
                  key={name}
                  className="flex items-center justify-between gap-2.5 lg:gap-4"
                >
                  <div className="min-w-0 leading-[normal] text-primary lg:leading-[1.45]">
                    <p className="text-sm font-bold lg:text-base">{name}</p>
                    <p className="text-xs lg:text-sm">{orders} pesanan</p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center justify-center rounded-full px-2.5 py-[5px] text-xs font-bold leading-[normal] lg:h-[30px] lg:rounded-2xl lg:px-3 lg:py-0 lg:text-sm ${chipClass}`}
                  >
                    {percent}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
