import reminderBell from '../../assets/admin/reminder-bell.svg';

export default function ReminderPanel({ title, items }) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-4 rounded-xl border border-primary bg-primary pt-4 lg:w-[334px]">
      <div className="flex items-center gap-2 px-4">
        <div className="relative h-[22.187px] w-5 shrink-0">
          <div className="absolute inset-[-2.82%_-3.13%]">
            <img alt="" src={reminderBell} className="block size-full max-w-none" />
          </div>
        </div>
        <h2 className="text-xl font-bold leading-[1.45] text-white">{title}</h2>
      </div>

      <div className="rounded-xl bg-white p-4">
        <ul className="flex flex-col gap-4 leading-[1.45] text-primary">
          {items.map(({ id, title: itemTitle, description, titleClass, descriptionClass }) => (
            <li key={id} className="flex flex-col gap-2">
              <p className={`font-bold ${titleClass}`}>{itemTitle}</p>
              <p className={descriptionClass}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
