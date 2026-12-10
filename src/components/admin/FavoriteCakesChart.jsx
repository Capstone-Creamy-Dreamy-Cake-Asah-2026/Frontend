import pieCustomFavorit from '../../assets/admin/pie-custom-favorit.svg';

export default function FavoriteCakesChart({ title, items }) {
  const summary = items.map(({ name, percent }) => `${name} ${percent}%`).join(', ');

  return (
    <section className="flex min-w-0 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:rounded-xl lg:p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 lg:gap-[5px] lg:px-4">
        <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">{title}</h2>

        <div className="flex flex-col items-center gap-y-2.5 lg:flex-row lg:flex-wrap lg:gap-x-[29px] lg:gap-y-4">
          <img
            src={pieCustomFavorit}
            alt={`Diagram lingkaran custom favorit: ${summary}`}
            className="size-40 shrink-0 lg:size-[199px]"
          />

          <ul className="admin-stagger flex w-full flex-col justify-center gap-2.5 lg:w-auto lg:min-w-[220px] lg:flex-1 lg:gap-4">
            {items.map(({ name, orders, percent, chipClass }) => (
              <li key={name} className="flex items-center justify-between gap-2.5 lg:gap-4">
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
        </div>
      </div>
    </section>
  );
}