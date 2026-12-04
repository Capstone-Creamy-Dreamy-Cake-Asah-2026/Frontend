const PX_PER_ORDER = 8;

export default function OrderTrendChart({ title, range, days }) {
  return (
    <section className="flex min-w-0 rounded-xl border border-primary bg-white p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-4 px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-1">
          <h2 className="text-xl font-bold leading-[1.45] text-primary">{title}</h2>
          <p className="text-right text-base leading-[1.45] text-primary">{range}</p>
        </div>

        <ul className="flex h-[210px] items-end justify-center gap-4">
          {days.map(({ day, value, selected }) => (
            <li key={day} className="flex min-w-0 flex-1 flex-col items-center gap-4">
              <p className="w-full text-center text-xs font-bold leading-[1.45] text-accent">{value}</p>
              <div
                role="img"
                aria-label={`${day}: ${value} pesanan`}
                style={{ height: value * PX_PER_ORDER }}
                className={`w-full shrink-0 rounded-lg ${
                  selected ? 'bg-primary' : 'border border-accent bg-surface'
                }`}
              />
              <p className="w-full text-center text-xs leading-[1.45] text-primary">{day}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
