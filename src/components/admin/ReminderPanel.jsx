import reminderBell from '../../assets/admin/reminder-bell.svg';

// Mobile: kartu putih sederhana. Desktop: panel burgundy dengan ikon lonceng.
export default function ReminderPanel({ title, items }) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:w-[334px] lg:gap-4 lg:rounded-xl lg:bg-primary lg:p-0 lg:pt-4">
      <div className="flex items-center gap-2 lg:px-4">
        <div className="relative hidden h-[22.187px] w-5 shrink-0 lg:block">
          <div className="absolute inset-[-2.82%_-3.13%]">
            <img alt="" src={reminderBell} className="block size-full max-w-none" />
          </div>
        </div>
        <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45] lg:text-white">
          {title}
        </h2>
      </div>

      <div className="lg:rounded-xl lg:bg-white lg:p-4">
        <ul className="admin-stagger flex flex-col gap-2.5 leading-[normal] text-primary lg:gap-4 lg:leading-[1.45]">
          {items.map(({ id, title: itemTitle, description, titleClass, descriptionClass }) => (
            <li key={id} className="flex flex-col gap-2.5 lg:gap-2">
              <p className={`text-sm font-bold ${titleClass}`}>{itemTitle}</p>
              <p className={`text-xs ${descriptionClass}`}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}