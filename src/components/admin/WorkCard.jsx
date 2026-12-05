export default function WorkCard({ title, detail, image }) {
  return (
    <li className="h-[358px] rounded-2xl border border-primary bg-white p-[13px] text-center text-primary">
      <div className="h-[260px] overflow-hidden rounded-xl border border-primary">
        <img
          src={image}
          alt={title}
          className="size-full scale-[1.111] object-cover object-[50%_47%]"
        />
      </div>
      <h3 className="mt-3 text-[21px] font-bold leading-[30px]">{title}</h3>
      <p className="text-sm leading-5">{detail}</p>
    </li>
  );
}
