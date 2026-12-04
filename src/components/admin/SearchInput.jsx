import ikonSearch from '../../assets/admin/ikon-search.svg';

export default function SearchInput({ label, placeholder, value, onChange }) {
  return (
    <label className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-full border border-primary bg-white px-[18px] py-[13px] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-surface">
      <span className="sr-only">{label}</span>
      <img alt="" src={ikonSearch} className="size-5 shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm leading-[1.45] text-primary outline-none placeholder:text-primary"
      />
    </label>
  );
}
