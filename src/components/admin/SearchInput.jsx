import ikonSearch from '../../assets/admin/ikon-search.svg';

export default function SearchInput({ label, placeholder, value, onChange }) {
  return (
    <label className="flex min-w-0 items-center gap-2 overflow-hidden rounded-full border border-primary bg-white px-3.5 py-[11px] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-surface lg:gap-2.5 lg:px-[18px] lg:py-[13px]">
      <span className="sr-only">{label}</span>
      <img alt="" src={ikonSearch} className="size-4 shrink-0 lg:size-5" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-xs leading-[normal] text-primary outline-none placeholder:text-primary lg:text-sm lg:leading-[1.45]"
      />
    </label>
  );
}
