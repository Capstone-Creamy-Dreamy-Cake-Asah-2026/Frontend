import downArrow from '../../assets/admin/down-arrow.svg';
import DropdownSelect from '../DropdownSelect';

export default function FilterSelect({ label, value, options, onChange, className = 'w-full sm:w-[250px]' }) {
    return (
        <DropdownSelect
            label={label}
            value={value}
            options={options}
            onChange={onChange}
            wrapperClassName={className}
            buttonClassName="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-full border border-primary bg-white py-[11px] px-3 text-xs leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface lg:py-[13px] lg:px-[18px] lg:text-sm lg:leading-[1.45]"
            renderIcon={(open) => (
                <>
                    <span
                        aria-hidden="true"
                        className={`shrink-0 text-xs leading-none text-primary transition-transform lg:hidden ${open ? 'rotate-180' : ''}`}
                    >
                        ⌄
                    </span>
                    <img
                        alt=""
                        src={downArrow}
                        className={`hidden size-5 shrink-0 transition-transform lg:block ${open ? 'rotate-180' : ''}`}
                    />
                </>
            )}
        />
    );
}