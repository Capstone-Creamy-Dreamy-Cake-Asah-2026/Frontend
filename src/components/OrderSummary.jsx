import { useEffect, useRef, useState } from "react";
import { useOrder } from "../context/order.js";
import { rupiah } from "../data/format.js";
import { extractPerCakeThemesAndNote } from "../utils/orderStatus.js";

const dateText = (d) =>
  d
    ? new Date(`${d}T00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback jika Clipboard API diblokir
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

const GRID_BY_LEVEL = {
  0: "md:grid-cols-[180px_minmax(0,1fr)_auto]",
  1: "md:grid-cols-[160px_minmax(0,1fr)_auto]",
  2: "md:grid-cols-[140px_minmax(0,1fr)_auto]",
};

function buildContextSummaryRows({
  order,
  itemSummaries,
  size,
  spongeExtra,
  flavourExtra,
}) {
  const { generalNote } = extractPerCakeThemesAndNote(order.note);

  const rawItems =
    Array.isArray(itemSummaries) && itemSummaries.length > 0
      ? itemSummaries.map(({ item, size: itemSize, spongeExtra: spEx, flavourExtra: flEx, quantity }) => ({
          cake: itemSize?.label || "-",
          basePrice: Number(itemSize?.price || 0),
          quantity: Math.max(1, Number(quantity) || 1),
          sponge: item.sponge,
          spongeExtra: Number(spEx || 0),
          flavour: item.flavour,
          flavourExtra: Number(flEx || 0),
          theme: item.theme,
          color: item.color,
          text: item.text,
          reference:
            (Array.isArray(item.files) && item.files.length ? item.files.join(", ") : "") ||
            item.referenceImage ||
            item.reference ||
            "",
          note: item.note,
        }))
      : [
          {
            cake: size?.label || "-",
            basePrice: Number(size?.price || 0),
            quantity: 1,
            sponge: order.sponge,
            spongeExtra: Number(spongeExtra || 0),
            flavour: order.flavour,
            flavourExtra: Number(flavourExtra || 0),
            theme: order.theme,
            color: order.color,
            text: order.text,
            reference:
              (Array.isArray(order.files) && order.files.length ? order.files.join(", ") : "") ||
              order.referenceImage ||
              order.reference ||
              "",
            note: "",
          },
        ];

  const cakeNodes = rawItems.map((it, idx) => {
    const qty = it.quantity;
    const spongeTotal = it.spongeExtra * qty;
    const flavourTotal = it.flavourExtra * qty;
    const themeColor = [it.theme, it.color]
      .filter((v) => v && String(v).trim() && String(v).trim() !== "-")
      .join("/");
    const refText = String(it.reference || "").trim();
    const isRefUrl = /^https?:\/\//i.test(refText);
    const itemNote =
      it.note && String(it.note).trim() && String(it.note).trim() !== "-"
        ? String(it.note).trim()
        : "";

    const children = [
      {
        key: `ctx-cake-${idx}-sponge`,
        label: "Kue Dasar",
        value: it.sponge || "-",
        amount: spongeTotal ? rupiah(spongeTotal) : "0",
      },
      {
        key: `ctx-cake-${idx}-flavour`,
        label: "Rasa Kue",
        value: it.flavour || "-",
        amount: flavourTotal ? rupiah(flavourTotal) : "0",
      },
      {
        key: `ctx-cake-${idx}-theme`,
        label: "Tema/Warna",
        value: themeColor || "-",
        amount: "0",
      },
      {
        key: `ctx-cake-${idx}-text`,
        label: "Tulisan di Kue",
        value: it.text?.trim() || "-",
      },
    ];

    if (refText && refText !== "-") {
      children.push({
        key: `ctx-cake-${idx}-reference`,
        label: "Referensi Desain",
        value: isRefUrl ? "Lihat referensi desain" : refText,
        ...(isRefUrl ? { href: refText, externalLinkLabel: "Lihat referensi desain" } : {}),
      });
    }

    if (itemNote) {
      children.push({
        key: `ctx-cake-${idx}-note`,
        label: "Catatan Tambahan",
        value: itemNote,
      });
    }

    return {
      key: `ctx-cake-${idx + 1}`,
      label: `Kue #${idx + 1}`,
      value: qty > 1 ? `${it.cake} (×${qty})` : it.cake,
      amount: rupiah(it.basePrice * qty),
      children,
    };
  });

  const rows = [
    {
      key: "customer-name",
      label: "Nama Pemesan",
      value: order.name?.trim() || "-",
    },
    {
      key: "customer-contact",
      label: "Kontak Pemesan",
      children: [
        {
          key: "customer-phone",
          label: "Nomor HP",
          value: order.whatsapp?.trim() || "-",
        },
        {
          key: "customer-email",
          label: "Alamat Email",
          value: order.email?.trim() || "-",
        },
      ],
    },
    {
      key: "ordered-products",
      label: "Produk yang Dipesan",
      children: cakeNodes,
    },
    {
      key: "pickup-date",
      label: "Tanggal Penerimaan",
      value: dateText(order.date),
    },
    {
      key: "pickup-time",
      label: "Jam Penerimaan",
      value: order.time ? `${order.time.replace(":", ".")} WIB` : "-",
    },
    {
      key: "delivery-method",
      label: "Jenis Penerimaan",
      value: order.method || "-",
    },
    {
      key: "delivery-address",
      label: "Alamat",
      value: order.address?.trim() || "-",
    },
  ];

  if (generalNote) {
    rows.push({
      key: "general-note",
      label: "Catatan Tambahan",
      value: generalNote,
    });
  }

  return rows;
}

function SummaryNode({ node, level = 0 }) {
  const { label, value, amount, href, externalLinkLabel, children } = node;
  const hasChildren = Array.isArray(children) && children.length > 0;
  const isGroupOnly = value === undefined;
  const isUrl = typeof href === "string" && /^https?:\/\//i.test(href.trim());
  const desktopGridClass = GRID_BY_LEVEL[Math.min(level, 2)];
  const labelWeightClass = level === 0 || hasChildren ? "font-semibold" : "font-normal";

  return (
    <div>
      {isGroupOnly ? (
        <div className="text-xs font-semibold md:text-sm">{label}</div>
      ) : (
        <div className={`grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 ${desktopGridClass} md:gap-x-4 md:gap-y-0`}>
          <div className={`col-start-1 row-start-1 min-w-0 text-xs ${labelWeightClass} md:text-sm`}>
            {label}
          </div>
          <div className="col-span-2 row-start-2 min-w-0 wrap-break-word text-xs font-medium md:col-span-1 md:col-start-2 md:row-start-1 md:text-sm md:font-normal">
            {isUrl ? (
              <a
                href={href.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/60 underline-offset-2 transition hover:text-primary-hover"
              >
                <span>{externalLinkLabel || "Lihat referensi desain"}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              value || "-"
            )}
          </div>
          {amount !== undefined && (
            <div className="col-start-2 row-start-1 min-w-0 whitespace-nowrap text-right text-xs font-bold md:col-start-3 md:text-sm">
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
              "relative pl-5 pt-1.5",
              "before:pointer-events-none before:absolute before:left-1.5 before:w-px before:bg-primary/25",
              isLast
                ? index === 0
                  ? "before:top-1 before:h-[11px]"
                  : "before:top-0 before:h-[15px]"
                : `${index === 0 ? "before:top-1" : "before:top-0"} before:bottom-0`,
              "after:pointer-events-none after:absolute after:left-1.5 after:top-[15px] after:h-px after:w-[9px] after:bg-primary/25",
            ].join(" ");

            return (
              <li key={child.key ?? `${child.label}-${index}`} className={connectorClass}>
                <SummaryNode node={child} level={level + 1} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function OrderSummary({
  totalLabel,
  total,
  extra = 0,
  showOrderId = true,
  orderIdOverride,
  orderIdNotice = null,
  summaryRows,
}) {
  const { order, itemSummaries, size, spongeExtra, flavourExtra } = useOrder();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const rows = summaryRows
    ? [...summaryRows]
    : buildContextSummaryRows({
        order,
        itemSummaries,
        size,
        spongeExtra,
        flavourExtra,
      });
  if (extra) {
    rows.push({
      key: "extra-fee",
      label: "Tambahan lain",
      value: "Kesulitan desain, warna, dan dekorasi",
      amount: rupiah(extra),
    });
  }
  const displayOrderId = orderIdOverride ?? (order.id || "C-12345");

  const handleCopy = async () => {
    const ok = await copyText(displayOrderId);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {showOrderId && (
        <div className="space-y-2">
          <div
            data-pop
            style={{ "--pop-delay": "140ms" }}
            className="flex items-center justify-between gap-3 rounded-2xl bg-primary p-4 text-base font-bold text-white md:text-xl"
          >
            <span>ID Pesanan</span>
            <div className="flex items-center gap-2">
              <span>#{displayOrderId}</span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={
                  copied
                    ? `ID ${displayOrderId} tersalin`
                    : `Salin ID Pesanan ${displayOrderId}`
                }
                title={copied ? "Tersalin!" : "Salin ID Pesanan"}
                className="inline-flex h-8 cursor-pointer items-center justify-center gap-1 rounded-full bg-white/15 px-2.5 text-xs font-semibold text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </>
                ) : (
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  >
                    <rect x="7" y="7" width="9" height="10" rx="2" />
                    <path d="M5 13H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          {orderIdNotice}
        </div>
      )}
      <section
        data-pop
        style={{ "--pop-delay": "200ms" }}
        className="rounded-2xl border border-primary bg-white p-4"
      >
        <h2 className="mb-3 font-bold">RINCIAN PESANAN</h2>
        <div className="flex flex-col gap-2.5">
          {rows.map((row, index) => (
            <SummaryNode key={row.key ?? `${row.label}-${index}`} node={row} level={0} />
          ))}
        </div>
        <p className="mt-4 flex justify-between font-bold">
          <span>{totalLabel}</span>
          <span>{rupiah(total)}</span>
        </p>
      </section>
    </>
  );
}
