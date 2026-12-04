import clipboardTask from '../../assets/admin/clipboard-task.svg';

export default function StatCard({ title, value, caption }) {
    return (
        <div className="flex min-w-0 flex-col rounded-2xl border border-accent bg-primary">
            <div className="flex items-end">
                <div className="p-2.5">
                    <img alt="" src={clipboardTask} className="h-[20.667px] w-[19.333px] shrink-0" />
                </div>
                <div className="p-2.5">
                    <p className="whitespace-nowrap text-sm font-bold leading-[1.45] text-white">{title}</p>
                </div>
            </div>
            <div className="rounded-2xl bg-white px-4 pb-4 pt-2.5">
                <p className="text-2xl font-extrabold leading-[1.45] text-primary">{value}</p>
                <p className="text-sm leading-[1.45] text-accent">{caption}</p>
            </div>
        </div>
    );
}