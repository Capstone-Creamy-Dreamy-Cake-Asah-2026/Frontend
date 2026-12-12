import { useIsDesktop } from '../../hooks/useMediaQuery';

const DESKTOP_GRID_BY_LEVEL = {
  0: 'lg:grid-cols-[180px_minmax(0,1fr)_auto]',
  1: 'lg:grid-cols-[160px_minmax(0,1fr)_auto]',
  2: 'lg:grid-cols-[140px_minmax(0,1fr)_auto]',
};

function InvoiceNode({ node, level = 0, isDesktop, referenceHref }) {
  const rowData = isDesktop ? node : { ...node, ...node.mobile };
  const { label, value, amount, isReferenceLink, href, children } = rowData;
  const hasChildren = Array.isArray(children) && children.length > 0;
  const isGroupOnly = value === undefined;
  const linkHref = href || (isReferenceLink ? referenceHref : '');
  const desktopGridClass = DESKTOP_GRID_BY_LEVEL[Math.min(level, 2)];
  const labelWeightClass = level === 0 || hasChildren ? 'font-semibold' : 'font-normal';

  return (
    <div>
      {isGroupOnly ? (
        <div className="text-xs font-semibold text-primary lg:text-sm">{label}</div>
      ) : (
        <div className={`grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 ${desktopGridClass} lg:gap-x-4 lg:gap-y-0`}>
          <div className={`col-start-1 row-start-1 min-w-0 text-xs ${labelWeightClass} lg:text-sm`}>{label}</div>
          <div className="col-span-2 row-start-2 min-w-0 wrap-break-word font-medium lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:font-normal">
            {linkHref ? (
              <a href={linkHref} target="_blank" rel="noreferrer" className="underline decoration-primary/60 underline-offset-2">
                {value}
              </a>
            ) : (
              value
            )}
          </div>
          {amount !== undefined && (
            <div className="col-start-2 row-start-1 min-w-0 whitespace-nowrap text-right font-bold lg:col-start-3">
              {amount}
            </div>
          )}
        </div>
      )}

      {hasChildren && (
        <ul role="list" className="mt-0.5">
          {children.map((child, index) => {
            const isLast = index === children.length - 1;
            const connectorClass = [
              'relative pl-5 pt-1.5',
              'before:pointer-events-none before:absolute before:left-1.5 before:w-px before:bg-primary/25',
              isLast
                ? index === 0
                  ? 'before:top-1 before:h-[11px]'
                  : 'before:top-0 before:h-[15px]'
                : `${index === 0 ? 'before:top-1' : 'before:top-0'} before:bottom-0`,
              'after:pointer-events-none after:absolute after:left-1.5 after:top-[15px] after:h-px after:w-[9px] after:bg-primary/25',
            ].join(' ');

            return (
              <li key={child.key ?? `${child.label}-${index}`} className={connectorClass}>
                <InvoiceNode
                  node={child}
                  level={level + 1}
                  isDesktop={isDesktop}
                  referenceHref={referenceHref}
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function OrderInvoice({ rows, estimate, mobileEstimate = estimate, referenceHref }) {
  const isDesktop = useIsDesktop();

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 text-sm leading-[normal] text-primary lg:block lg:p-4 lg:leading-[1.45]">
      <h2 className="text-sm font-bold lg:pb-2 lg:text-base">RINCIAN PESANAN</h2>

      <div className="admin-stagger flex flex-col gap-2.5 lg:gap-2.5">
        {rows.map((row, index) => (
          <InvoiceNode
            key={row.key ?? `${row.label}-${index}`}
            node={row}
            level={0}
            isDesktop={isDesktop}
            referenceHref={referenceHref}
          />
        ))}

        <div className="flex items-start justify-between gap-x-3 pt-1 font-bold lg:grid lg:grid-cols-3 lg:items-end lg:gap-x-4 lg:pt-2 lg:text-base">
          <p className="lg:col-span-2">ESTIMASI SEMENTARA</p>
          <p className="whitespace-nowrap lg:text-right">{isDesktop ? estimate : mobileEstimate}</p>
        </div>
      </div>
    </section>
  );
}