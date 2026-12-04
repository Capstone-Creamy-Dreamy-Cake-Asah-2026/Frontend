import downArrow from '../../assets/admin/down-arrow.svg';

export default function FilterSelect({ label, value, options, onChange, className = 'w-full sm:w-[250px]' }) {
    return (
        <label className={`relative block ${className}`}>
            <span className="sr-only">{label}</span>
            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full cursor-pointer appearance-none overflow-hidden rounded-full border border-primary bg-white py-[13px] pl-[18px] pr-12 text-sm leading-[1.45] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            <img
                alt=""
                src={downArrow}
                className="pointer-events-none absolute right-[18px] top-1/2 size-5 -translate-y-1/2"
            />
        </label>
    );
}