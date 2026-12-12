import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import CancelOrderCard from "../../components/admin/CancelOrderCard";
import CancellationReasonCard from "../../components/admin/CancellationReasonCard";
import Notice from "../../components/admin/Notice";
import OrderInvoice from "../../components/admin/OrderInvoice";
import PriceConfirmationCard from "../../components/admin/PriceConfirmationCard";
import ProductionStatusCard from "../../components/admin/ProductionStatusCard";
import ReferenceGallery from "../../components/admin/ReferenceGallery";
import StatusChip from "../../components/admin/StatusChip";
import { useIsDesktop } from "../../hooks/useMediaQuery";
import {
  getAdminOrderById,
  getAdminOrders,
  updateAdminOrder,
} from "../../services/adminPesanan";
import { extractPerCakeThemesAndNote } from "../../utils/orderStatus";

const backendToAdminStatus = {
  pending_confirmation: "konfirmasi",
  pending_payment: "bayar",
  confirmed: "produksi",
  in_production: "produksi",
  ready: "siap",
  shipped: "dikirim",
  completed: "selesai",
  cancelled: "batal",
};

const adminToBackendStatus = {
  konfirmasi: "pending_confirmation",
  bayar: "pending_payment",
  produksi: "in_production",
  siap: "ready",
  dikirim: "shipped",
  selesai: "completed",
  batal: "cancelled",
};

function formatRp(amount) {
  return `Rp${Number(amount || 0).toLocaleString("id-ID")}`;
}

function formatDateIndo(dateValue) {
  if (!dateValue) return "-";
  const str = String(dateValue).trim();
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(str)
    ? new Date(`${str}T00:00:00`)
    : new Date(str);
  if (Number.isNaN(parsed.getTime())) return str.replace(/\s+/g, " ");
  return parsed.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTimeIndo(timeStr) {
  if (!timeStr) return "-";
  const clean = String(timeStr).slice(0, 5).replace(":", ".");
  return `${clean} WIB`;
}

function resolveAttachmentUrl(rawUrl) {
  const value = String(rawUrl || "").trim();
  if (!value) return "";
  const apiBase = import.meta.env.VITE_API_BASE_URL;
  if (value.includes("/orders/attachments/") && apiBase) {
    try {
      const parsed = new URL(value);
      const base = new URL(apiBase);
      if (parsed.origin !== base.origin) {
        return `${base.origin}${parsed.pathname}${parsed.search}`;
      }
    } catch {
      return value;
    }
  }
  return value;
}

function formatItemCakeLabel(it) {
  const productName = (it.product_name || "").trim();
  const variantName = (it.variant_name || "").trim();
  if (!variantName || variantName.toLowerCase() === "standar") {
    return productName || "Custom Cake";
  }
  if (
    !productName ||
    variantName.toLowerCase().includes(productName.toLowerCase())
  ) {
    return variantName;
  }
  return `${productName} (${variantName})`;
}

function extractFileName(url, fallbackIndex) {
  try {
    const clean = url.split("?")[0];
    const last = clean.split("/").filter(Boolean).pop();
    if (last) return decodeURIComponent(last);
  } catch {
    // gunakan nama fallback
  }
  return `Referensi-${fallbackIndex + 1}.webp`;
}

function mapRawOrderToDetail(raw) {
  const items = Array.isArray(raw.items) ? raw.items : [];
  const adminStatus = backendToAdminStatus[raw.order_status] || "konfirmasi";

  const seenUrls = new Set();
  const references = [];
  items.forEach((it) => {
    const rawUrls = String(it.reference_image_url || "")
      .split(",")
      .map((u) => resolveAttachmentUrl(u))
      .filter(Boolean);
    rawUrls.forEach((src) => {
      if (seenUrls.has(src)) return;
      seenUrls.add(src);
      const idx = references.length;
      references.push({
        id: `ref-${idx}`,
        fileName: extractFileName(src, idx),
        src,
        alt: `Referensi desain ${idx + 1}`,
      });
    });
  });

  const { themesByCake, generalNote } = extractPerCakeThemesAndNote(
    raw.customer_notes,
  );

  let itemsAndOptionsTotal = 0;
  const cakeGroups = [];
  const cakeChildren = items.map((it, idx) => {
    const opts = Array.isArray(it.options) ? it.options : [];
    const spongeOpt = opts.find((o) =>
      ["base_cake", "sponge", "base"].includes(
        String(o.option_group || "").toLowerCase(),
      ),
    );
    const flavourOpt = opts.find((o) =>
      ["flavor", "flavour", "filling"].includes(
        String(o.option_group || "").toLowerCase(),
      ),
    );
    const qty = Math.max(1, Number(it.quantity) || 1);
    const unitPrice = Number(it.unit_price || 0);
    const spongePrice = Number(spongeOpt?.price_at_order || 0);
    const flavourPrice = Number(flavourOpt?.price_at_order || 0);
    const itemBaseTotal = unitPrice * qty;
    const spongeTotal = spongePrice * qty;
    const flavourTotal = flavourPrice * qty;
    itemsAndOptionsTotal += itemBaseTotal + spongeTotal + flavourTotal;

    const cakeLabel = formatItemCakeLabel(it);
    const cakeDisplay = qty > 1 ? `${cakeLabel} (×${qty})` : cakeLabel;
    const itemTheme =
      themesByCake[idx + 1] || (items.length === 1 ? raw.occasion_type : "");
    const themeColor = [itemTheme, it.dominant_color]
      .filter((v) => v && String(v).trim() && String(v).trim() !== "-")
      .join("/");

    const itemSeenUrls = new Set();
    const itemReferences = String(it.reference_image_url || "")
      .split(",")
      .map((u) => resolveAttachmentUrl(u))
      .filter((src) => {
        if (!src || itemSeenUrls.has(src)) return false;
        itemSeenUrls.add(src);
        return true;
      })
      .map((src, referenceIndex) => ({
        id: `cake-${idx}-ref-${referenceIndex}`,
        fileName: extractFileName(src, referenceIndex),
        src,
        alt: `Referensi kue ${idx + 1}, gambar ${referenceIndex + 1}`,
      }));

    cakeGroups.push({
      id: `cake-${idx}`,
      title: `Kue #${idx + 1}`,
      cakeName: cakeDisplay,
      references: itemReferences,
    });

    const itemNote =
      it.note && String(it.note).trim() && String(it.note).trim() !== "-"
        ? String(it.note).trim()
        : "";

    const children = [
      {
        key: `cake-${idx}-sponge`,
        label: "Kue Dasar",
        value: spongeOpt?.name || "-",
        amount: spongeTotal > 0 ? formatRp(spongeTotal) : "0",
      },
      {
        key: `cake-${idx}-flavour`,
        label: "Rasa Kue",
        value: flavourOpt?.name || "-",
        amount: flavourTotal > 0 ? formatRp(flavourTotal) : "0",
      },
      {
        key: `cake-${idx}-theme`,
        label: "Tema/Warna",
        value: themeColor || "-",
        amount: "0",
      },
      {
        key: `cake-${idx}-text`,
        label: "Tulisan di Kue",
        value: it.cake_text?.trim() || "-",
      },
    ];

    if (itemReferences.length > 0) {
      children.push({
        key: `cake-${idx}-reference`,
        label: "Referensi Desain",
        value:
          itemReferences.length === 1
            ? itemReferences[0].fileName
            : `${itemReferences.length} foto referensi`,
        href: itemReferences[0].src,
        isReferenceLink: true,
      });
    }

    if (itemNote) {
      children.push({
        key: `cake-${idx}-note`,
        label: "Catatan Tambahan",
        value: itemNote,
      });
    }

    return {
      key: `cake-${idx + 1}`,
      label: `Kue #${idx + 1}`,
      value: cakeDisplay,
      amount: formatRp(itemBaseTotal),
      children,
    };
  });

  const shippingFee = Number(raw.shipping_fee || 0);
  const additionalFee = Number(raw.additional_fee || 0);
  const totalExtra = additionalFee + shippingFee;

  const invoiceRows = [
    {
      key: "customer-name",
      label: "Nama Pemesan",
      value: raw.customer_name?.trim() || "-",
    },
    {
      key: "customer-contact",
      label: "Kontak Pemesan",
      children: [
        {
          key: "customer-phone",
          label: "Nomor HP",
          value: raw.customer_phone?.trim() || "-",
        },
        {
          key: "customer-email",
          label: "Alamat Email",
          value: raw.customer_email?.trim() || "-",
        },
      ],
    },
    {
      key: "ordered-products",
      label: "Produk yang Dipesan",
      children: cakeChildren,
    },
    {
      key: "pickup-date",
      label: "Tanggal Penerimaan",
      value: formatDateIndo(raw.delivery_date_iso || raw.delivery_date),
    },
    {
      key: "pickup-time",
      label: "Jam Penerimaan",
      value: formatTimeIndo(raw.delivery_time),
    },
    {
      key: "delivery-method",
      label: "Jenis Penerimaan",
      value:
        raw.delivery_method === "self_pickup" ? "Ambil Sendiri" : "Kurir",
      amount: shippingFee > 0 ? formatRp(shippingFee) : "0",
    },
    {
      key: "delivery-address",
      label: "Alamat",
      value: raw.delivery_address?.trim() || "-",
    },
  ];

  if (generalNote) {
    invoiceRows.push({
      key: "general-note",
      label: "Catatan Tambahan",
      value: generalNote,
    });
  }

  const orderCode = (raw.order_code || raw.id || "").toUpperCase();
  const displayId = orderCode.startsWith("#") ? orderCode : `#${orderCode}`;

  return {
    uuid: raw.id,
    id: displayId,
    status: adminStatus,
    paymentConfirmed: Boolean(raw.payment_confirmed),
    basePrice: itemsAndOptionsTotal,
    extraFee: totalExtra,
    estimate: formatRp(itemsAndOptionsTotal),
    mobileEstimate: formatRp(itemsAndOptionsTotal),
    priceSent: raw.order_status !== "pending_confirmation",
    cancellationReason: raw.cancellation_reason || "",
    references,
    cakeGroups,
    invoiceRows,
  };
}

function readStoredOrderId() {
  try {
    return sessionStorage.getItem("adminLastOrderId") || "";
  } catch {
    return "";
  }
}

export default function AdminDetailPesanan({
  onNavigate,
  onLogout,
  animateSidebar,
}) {
  const { orderId } = useParams();
  const isDesktop = useIsDesktop();

  const [detail, setDetail] = useState(null);
  const [status, setStatus] = useState("konfirmasi");
  const [basePrice, setBasePrice] = useState(0);
  const [extraFee, setExtraFee] = useState(0);
  const [priceSent, setPriceSent] = useState(false);
  const [loadedForParam, setLoadedForParam] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [actionMsg, setActionMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [cancelDraft, setCancelDraft] = useState(false);

  const paramKey = orderId || "__latest__";
  const loading = loadedForParam !== paramKey;

  useEffect(() => {
    let isMounted = true;

    async function loadOrderDetail() {
      try {
        const targetId = orderId || readStoredOrderId();
        let rawOrder = null;

        if (targetId) {
          try {
            rawOrder = await getAdminOrderById(targetId);
          } catch {
            rawOrder = null;
          }
        }

        if (!rawOrder) {
          const listRes = await getAdminOrders();
          const list = Array.isArray(listRes)
            ? listRes
            : Array.isArray(listRes?.orders)
              ? listRes.orders
              : [];
          if (list[0]?.id) {
            rawOrder = await getAdminOrderById(list[0].id);
          }
        }

        if (!isMounted) return;

        if (!rawOrder) {
          setDetail(null);
          setErrorMsg("Belum ada pesanan untuk ditampilkan.");
          setLoadedForParam(paramKey);
          return;
        }

        try {
          sessionStorage.setItem(
            "adminLastOrderId",
            String(rawOrder.order_code || rawOrder.id),
          );
        } catch {
          // abaikan error sessionStorage
        }

        const mapped = mapRawOrderToDetail(rawOrder);
        setDetail(mapped);
        setStatus(mapped.status);
        setBasePrice(mapped.basePrice);
        setExtraFee(mapped.extraFee);
        setPriceSent(mapped.priceSent);
        setCancelDraft(false);
        setErrorMsg("");
        setActionMsg("");
        setLoadedForParam(paramKey);
      } catch (err) {
        if (!isMounted) return;
        console.error("Gagal memuat detail pesanan admin:", err);
        setErrorMsg(
          err.response?.data?.message || "Gagal memuat detail pesanan.",
        );
        setLoadedForParam(paramKey);
      }
    }

    loadOrderDetail();
    return () => {
      isMounted = false;
    };
  }, [orderId, paramKey]);

  const statusLocked = !detail?.paymentConfirmed;

  const handleConfirmPrice = async () => {
    if (!detail?.uuid || saving) return;
    setSaving(true);
    setActionMsg("");
    try {
      const updatedRaw = await updateAdminOrder(detail.uuid, {
        basePrice: Number(basePrice || 0),
        additionalFee: Number(extraFee || 0),
        orderStatus: "pending_payment",
      });
      if (updatedRaw) {
        const mapped = mapRawOrderToDetail(updatedRaw);
        setDetail(mapped);
        setStatus(mapped.status);
        setBasePrice(mapped.basePrice);
        setExtraFee(mapped.extraFee);
      } else {
        setStatus("bayar");
      }
      setPriceSent(true);
      setCancelDraft(false);
      setActionMsg("Harga dikonfirmasi dan dikirim ke pelanggan.");
    } catch (err) {
      console.error("Gagal mengonfirmasi harga pesanan:", err);
      setActionMsg(
        err.response?.data?.message || "Gagal mengonfirmasi harga pesanan.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateStatus = async (nextStatus) => {
    if (!detail?.uuid || saving) return;
    const backendStatus = adminToBackendStatus[nextStatus];
    if (!backendStatus) return;

    if (nextStatus === "batal") {
      setCancelDraft(true);
      return;
    }

    setSaving(true);
    setActionMsg("");
    try {
      const updatedRaw = await updateAdminOrder(detail.uuid, {
        orderStatus: backendStatus,
      });
      if (updatedRaw) {
        const mapped = mapRawOrderToDetail(updatedRaw);
        setDetail(mapped);
        setStatus(mapped.status);
        setCancelDraft(false);
      } else {
        setStatus(nextStatus);
      }
      setActionMsg("Status produksi berhasil diperbarui.");
    } catch (err) {
      console.error("Gagal memperbarui status pesanan:", err);
      setActionMsg(
        err.response?.data?.message || "Gagal memperbarui status pesanan.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancelOrder = async (reason) => {
    if (!detail?.uuid || saving) return;
    setSaving(true);
    setActionMsg("");
    try {
      const updatedRaw = await updateAdminOrder(detail.uuid, {
        orderStatus: "cancelled",
        cancellationReason: reason,
      });
      if (updatedRaw) {
        const mapped = mapRawOrderToDetail(updatedRaw);
        setDetail(mapped);
        setStatus(mapped.status);
        setCancelDraft(false);
      } else {
        setStatus("batal");
      }
      setActionMsg("Pesanan berhasil dibatalkan.");
    } catch (err) {
      console.error("Gagal membatalkan pesanan:", err);
      setActionMsg(
        err.response?.data?.message || "Gagal membatalkan pesanan.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      activeKey="pesanan"
      onNavigate={onNavigate}
      onLogout={onLogout}
      animateSidebar={animateSidebar}
    >
      <div className="flex flex-col gap-4 lg:block">
        <button
          type="button"
          onClick={() => onNavigate?.("pesanan")}
          className="cursor-pointer self-start text-left text-xs leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        >
          ‹&nbsp;&nbsp;Kembali ke pesanan
        </button>

        <div className="flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-4 lg:gap-y-3">
          <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
            Detail pesanan
          </h1>
          <div className="lg:pb-1">
            <StatusChip status={status} size="lg" />
          </div>
        </div>

        {!detail && loading && (
          <div className="flex items-start justify-between gap-4 rounded-2xl bg-primary p-4 text-lg font-bold leading-[normal] text-white lg:mt-[54px] lg:items-center lg:text-xl lg:leading-[1.45]">
            <p>ID Pesanan</p>
            <p>Memuat...</p>
          </div>
        )}

        {errorMsg && !loading ? (
          <div className="mt-4">
            <Notice>{errorMsg}</Notice>
          </div>
        ) : null}

        {detail && (
          <div
            className={`admin-stagger grid min-w-0 items-start gap-4 lg:mt-[54px] lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)] transition-opacity ${
              loading ? "opacity-70" : "opacity-100"
            }`}
          >
            <div className="flex min-w-0 flex-col gap-4">
              <div className="flex items-start justify-between gap-4 rounded-2xl bg-primary p-4 text-lg font-bold leading-[normal] text-white lg:items-center lg:text-xl lg:leading-[1.45]">
                <p>ID Pesanan</p>
                <p>{loading ? "Memuat..." : detail?.id || "-"}</p>
              </div>
              <OrderInvoice
                rows={detail.invoiceRows}
                estimate={detail.estimate}
                mobileEstimate={detail.mobileEstimate}
                referenceHref={detail.references[0]?.src}
              />
              <ReferenceGallery cakeGroups={detail.cakeGroups} />
            </div>

            <aside
              aria-label="Pengelolaan pesanan"
              className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-4"
            >
              <PriceConfirmationCard
                basePrice={basePrice}
                extraFee={extraFee}
                onBasePriceChange={setBasePrice}
                onExtraFeeChange={setExtraFee}
                onConfirm={handleConfirmPrice}
                confirmed={priceSent || saving || cancelDraft}
              />
              <ProductionStatusCard
                key={status}
                status={status}
                disabled={saving}
                onUpdate={handleUpdateStatus}
                onDraftChange={(nextStatus) =>
                  setCancelDraft(nextStatus === "batal")
                }
              />
              {cancelDraft && (
                <CancelOrderCard
                  disabled={saving}
                  onCancel={handleCancelOrder}
                />
              )}
              {status === "batal" && detail.cancellationReason && (
                <CancellationReasonCard reason={detail.cancellationReason} />
              )}
              {statusLocked && (
                <Notice>
                  {isDesktop
                    ? "Status produksi aktif setelah pembayaran terkonfirmasi. Pembatalan tetap tersedia."
                    : "Status produksi aktif setelah pembayaran terkonfirmasi. Pembatalan tetap tersedia."}
                </Notice>
              )}
            </aside>
          </div>
        )}

        <p role="status" className="sr-only">
          {actionMsg ||
            (priceSent ? "Harga dikonfirmasi dan dikirim ke pelanggan." : "")}
        </p>
      </div>
    </AdminLayout>
  );
}
