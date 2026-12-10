export default function Notice({ title, children }) {
  return (
    <div
      role="note"
      className="lg:rounded-lg lg:border-l-4 lg:border-accent lg:bg-[rgba(255,233,233,0.5)] lg:py-3 lg:pl-5 lg:pr-4"
    >
      <div className="text-xs leading-[normal] text-primary lg:text-sm lg:font-medium lg:leading-[22px] lg:text-accent">
        {title && <p className="mb-4 text-sm font-bold lg:mb-0">{title}</p>}
        {typeof children === 'string' ? <p>{children}</p> : children}
      </div>
    </div>
  );
}