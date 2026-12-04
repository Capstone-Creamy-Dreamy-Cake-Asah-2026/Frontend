import pieCustomFavorit from '../../assets/admin/pie-custom-favorit.svg';

export default function FavoriteCakesChart({ title, items }) {
  const summary = items.map(({ name, percent }) => `${name} ${percent}%`).join(', ');

  return (
    <section className="flex min-w-0 rounded-xl border border-primary bg-white p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-[5px] px-4">
        <h2 className="text-xl font-bold leading-[1.45] text-primary">{title}</h2>

        <div className="flex flex-wrap items-center gap-x-[29px] gap-y-4">
          <img
            src={pieCustomFavorit}
            alt={`Diagram lingkaran custom favorit: ${summary}`}
            className="size-[199px] shrink-0"
          />

          <ul className="flex min-w-[220px] flex-1 flex-col justify-center gap-4">
            {items.map(({ name, orders, percent, chipClass }) => (
              <li key={name} className="flex items-center justify-between gap-4">
                <div className="min-w-0 leading-[1.45] text-primary">
                  <p className="text-base font-bold">{name}</p>
                  <p className="text-sm">{orders} pesanan</p>
                </div>
                <span
                  className={`flex h-[30px] shrink-0 items-center justify-center rounded-2xl px-3 text-sm font-bold ${chipClass}`}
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
