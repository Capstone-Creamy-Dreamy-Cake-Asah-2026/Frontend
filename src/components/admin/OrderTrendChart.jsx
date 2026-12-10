export default function OrderTrendChart({ title, range, days }) {
  return (
    <section className="flex min-w-0 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:rounded-xl lg:p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 lg:gap-4 lg:px-4">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-12 lg:gap-y-1">
          <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">
            {title}
          </h2>
          <p className="text-xs leading-[normal] text-primary lg:text-right lg:text-base lg:leading-[1.45]">
            {range}
          </p>
        </div>

        <ul className="admin-stagger flex items-end justify-center gap-1.5 lg:h-[210px] lg:gap-4">
          {days.map(({ day, value, selected }) => (
            <li key={day} className="flex min-w-0 flex-1 flex-col items-center gap-1.5 lg:gap-4">
              <p className="w-full text-center text-xs font-bold leading-[normal] text-primary lg:text-accent lg:leading-[1.45]">
                {value}
              </p>
              <div
                role="img"
                aria-label={`${day}: ${value} pesanan`}
                style={{ '--v': value }}
                className={`h-[calc(var(--v)*6px)] w-full shrink-0 rounded-lg lg:h-[calc(var(--v)*8px)] ${selected ? 'border border-primary bg-primary lg:border-0' : 'border border-accent bg-surface'
                  }`}
              />
              <p className="w-full text-center text-xs leading-[normal] text-primary lg:leading-[1.45]">{day}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}