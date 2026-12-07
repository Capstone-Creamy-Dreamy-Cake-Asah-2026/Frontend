import ikonSearch from '../../assets/admin/ikon-search.svg';
import { useIsDesktop } from '../../hooks/useMediaQuery';

// Mobile: tanpa ikon, teks 12px, dan placeholder bisa berbeda dari desktop.
export default function SearchInput({ label, placeholder, mobilePlaceholder = placeholder, value, onChange }) {
  const isDesktop = useIsDesktop();

  return (
    <label className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-full border border-primary bg-white px-3.5 py-[11px] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-surface lg:px-[18px] lg:py-[13px]">
      <span className="sr-only">{label}</span>
      <img alt="" src={ikonSearch} className="hidden size-5 shrink-0 lg:block" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={isDesktop ? placeholder : mobilePlaceholder}
        className="min-w-0 flex-1 bg-transparent text-xs leading-[normal] text-primary outline-none placeholder:text-primary lg:text-sm lg:leading-[1.45]"
      />
    </label>
  );
}