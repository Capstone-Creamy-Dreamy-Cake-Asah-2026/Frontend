import clipboardTask from '../../assets/admin/clipboard-task.svg';

const BORDER = { accent: 'border-accent', primary: 'border-accent lg:border-primary' };

// Mobile: judul 12px tanpa ikon. Tanpa `caption`, angka ditampilkan di tengah.
export default function StatCard({ title, value, caption, tone = 'accent', className = '' }) {
    return (
        <div className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-primary ${BORDER[tone]} ${className}`}>
            <div className={`flex min-w-0 items-center gap-2 px-3 py-2.5 lg:p-2.5 ${caption ? '' : 'flex-1'}`}>
                <img
                    alt=""
                    src={clipboardTask}
                    className="hidden h-[20.667px] w-[19.333px] shrink-0 lg:block"
                />
                <p className="min-w-0 flex-1 wrap-break-word text-xs font-bold leading-[normal] text-white lg:text-sm lg:leading-[1.45]">
                    {title}
                </p>
            </div>
            <div
                className={`flex flex-col gap-0.5 rounded-2xl bg-white p-2.5 lg:gap-0 lg:px-4 lg:pb-4 lg:pt-2.5 ${caption ? 'flex-1' : 'lg:justify-center'
                    }`}
            >
                <p
                    className={`text-base font-bold leading-[normal] text-primary lg:text-2xl lg:font-extrabold lg:leading-[1.45] ${caption ? '' : 'lg:text-center'
                        }`}
                >
                    {value}
                </p>
                {caption && (
                    <p className="text-xs leading-[normal] text-accent lg:text-sm lg:leading-[1.45]">{caption}</p>
                )}
            </div>
        </div>
    );
}