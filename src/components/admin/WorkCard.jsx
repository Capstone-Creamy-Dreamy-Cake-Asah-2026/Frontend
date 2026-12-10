// Mobile: kartu kecil dengan foto persegi. Desktop: kartu tinggi tetap dengan foto 260px.
export default function WorkCard({ title, detail, image }) {
  return (
    <li className="flex min-w-0 flex-col items-center gap-1 rounded-2xl border border-primary bg-white p-2 text-center leading-[normal] text-primary lg:block lg:h-[358px] lg:gap-0 lg:p-[13px]">
      <div className="aspect-square w-full overflow-hidden rounded-xl border border-primary lg:aspect-auto lg:h-[260px]">
        <img
          src={image}
          alt={title}
          className="size-full scale-[1.111] object-cover object-[50%_47%]"
        />
      </div>
      <h3 className="w-full text-sm font-bold lg:mt-3 lg:text-[21px] lg:leading-[30px]">{title}</h3>
      <p className="w-full text-xs text-primary-hover lg:text-sm lg:leading-5 lg:text-primary">{detail}</p>
    </li>
  );
}