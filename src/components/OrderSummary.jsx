import { useEffect, useRef, useState } from "react";
import { useOrder } from "../context/order.js";
import { rupiah } from "../data/format.js";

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

export default function OrderSummary({
  totalLabel,
  total,
  extra = 0,
  showOrderId = true,
  orderIdOverride,
  orderIdNotice = null,
  summaryRows,
}) {
  const { order, size, spongeExtra, flavourExtra } = useOrder();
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
    : [
        ["Jenis kue", size.label, rupiah(size.price)],
        ["Kue dasar", order.sponge, spongeExtra ? rupiah(spongeExtra) : "0"],
        ["Rasa kue", order.flavour, flavourExtra ? rupiah(flavourExtra) : "0"],
        [
          "Tema/warna",
          [order.theme, order.color].filter(Boolean).join("/"),
          "0",
        ],
        ["Tulisan di kue", order.text || "-"],
        ["Referensi desain", order.files.join(", ") || order.reference || "-"],
        ["Tanggal penerimaan", dateText(order.date)],
        ["Jam", order.time ? `${order.time.replace(":", ".")} WIB` : "-"],
        ["Jenis penerimaan", order.method],
        ["Alamat", order.address || "-"],
        ["Catatan tambahan", order.note || "-"],
      ];
  if (extra)
    rows.push([
      "Tambahan lain",
      "Kesulitan desain, warna, dan dekorasi",
      rupiah(extra),
    ]);
  const displayOrderId = orderIdOverride ?? (order.id || "C-12345");
  const groupedRows = rows.filter((row) => row[3]?.group);
  const commonRows = rows.filter((row) => !row[3]?.group);
  const itemGroups = [...new Set(groupedRows.map((row) => row[3].group))];

  const renderRow = ([label, value, price], index, prefix) => {
    const isReference = label === "Referensi desain";
    const isUrl =
      typeof value === "string" && /^https?:\/\//i.test(value.trim());

    return (
      <div
        key={`${prefix}-${label}-${index}`}
        className="grid grid-cols-[1fr_auto] gap-x-3 md:grid-cols-[1fr_1.4fr_7rem]"
      >
        <dt className="text-xs md:text-sm">{label}</dt>
        <dd className="col-start-1 break-words text-xs md:col-start-2 md:text-sm">
          {isReference && isUrl ? (
            <a
              href={value.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/60 underline-offset-2 transition hover:text-primary-hover"
            >
              <span>Lihat referensi desain</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            value || "-"
          )}
        </dd>
        {price !== undefined && (
          <dd className="col-start-2 row-start-1 text-right font-bold md:col-start-3">
            {price}
          </dd>
        )}
      </div>
    );
  };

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
        {itemGroups.length > 0 && (
          <div className="space-y-3">
            {itemGroups.map((group) => {
              const groupRows = groupedRows.filter(
                (row) => row[3].group === group,
              );
              return (
                <dl
                  key={group}
                  className="space-y-2 rounded-xl border border-blush bg-soft/40 p-3"
                >
                  <dt className="text-sm font-extrabold text-primary">
                    Kue #{group}
                  </dt>
                  {groupRows.map((row, index) =>
                    renderRow(row, index, `cake-${group}`),
                  )}
                </dl>
              );
            })}
          </div>
        )}
        {commonRows.length > 0 && (
          <dl
            className={
              itemGroups.length > 0
                ? "mt-3 space-y-2 border-t border-blush pt-3"
                : "space-y-2"
            }
          >
            {commonRows.map((row, index) => renderRow(row, index, "common"))}
          </dl>
        )}
        <p className="mt-4 flex justify-between font-bold">
          <span>{totalLabel}</span>
          <span>{rupiah(total)}</span>
        </p>
      </section>
    </>
  );
}
