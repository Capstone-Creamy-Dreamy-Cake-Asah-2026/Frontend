export default function Notice({ title, children }) {
  return (
    <div
      role="note"
      className="rounded-lg border-l-4 border-accent bg-[rgba(255,233,233,0.5)] py-3 pl-5 pr-4"
    >
      <div className="text-sm font-medium leading-[22px] text-accent">
        {title && <p className="font-bold">{title}</p>}
        {typeof children === 'string' ? <p>{children}</p> : children}
      </div>
    </div>
  )
};