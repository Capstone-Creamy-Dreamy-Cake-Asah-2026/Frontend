import { useEffect, useMemo, useState } from "react";
import downloadIcon from "../../assets/admin/download.svg";
import AdminLayout from "../../components/admin/AdminLayout";
import FilterSelect from "../../components/admin/FilterSelect";
import OrdersTable from "../../components/admin/OrdersTable";
import Pagination from "../../components/admin/Pagination";
import SearchInput from "../../components/admin/SearchInput";
import StatCard from "../../components/admin/StatCard";
import { matchesCakeTypeFilter } from "../../utils/cakeType";
import { rangeOptions, cakeTypeOptions } from "../../data/adminDashboard";
import {
  MOBILE_PAGE_SIZE,
  PAGE_SIZE,
  statusSortOptions,
} from "../../data/adminPesanan";
import {
  STATUS_LABELS,
  STATUS_SORT_ORDER,
} from "../../components/admin/statusLabels";
import { useIsDesktop } from "../../hooks/useMediaQuery";
import {
  getAdminOrders,
  getOrderStatusCounts,
} from "../../services/adminPesanan";
import exportOrdersCsv from "../../utils/exportOrdersCsv";

const orderStatusMap = {
  pending_confirmation: "konfirmasi",
  pending_payment: "bayar",
  confirmed: "produksi",
  in_production: "produksi",
  ready: "siap",
  shipped: "dikirim",
  completed: "selesai",
  cancelled: "batal",
};

function formatRupiah(amount) {
  if (amount === null || amount === undefined || Number(amount) === 0) {
    return "Menunggu konfirmasi";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(Number(amount))
    .replace(/\s/g, "");
}

function formatDateID(dateStr) {
  if (!dateStr) return "-";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return String(dateStr);
  return parsed.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTimeWIB(timeStr) {
  if (!timeStr) return "-";
  const clean = String(timeStr).slice(0, 5).replace(":", ".");
  return `${clean} WIB`;
}

export default function AdminPesanan({ onNavigate, onLogout, animateSidebar }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [range, setRange] = useState(rangeOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [statusFilter, setStatusFilter] = useState(statusSortOptions[0].value);
  const [page, setPage] = useState(1);
  const [rawOrders, setRawOrders] = useState([]);
  const [statusCounts, setStatusCounts] = useState(null);
  const [loading, setLoading] = useState(true);

  const isDesktop = useIsDesktop();
  const pageSize = isDesktop ? PAGE_SIZE : MOBILE_PAGE_SIZE;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let isMounted = true;
    let timeoutId = null;

    async function fetchOrders(isBackground = false) {
      if (!isBackground) setLoading(true);
      try {
        const [ordersRes, countsRes] = await Promise.allSettled([
          getAdminOrders(),
          getOrderStatusCounts(),
        ]);

        if (!isMounted) return;

        if (ordersRes.status === "fulfilled") {
          const payload = ordersRes.value;
          const list = Array.isArray(payload)
            ? payload
            : Array.isArray(payload?.orders)
              ? payload.orders
              : [];
          setRawOrders(list);
        }

        if (countsRes.status === "fulfilled" && countsRes.value) {
          setStatusCounts(countsRes.value);
        }
      } catch (error) {
        console.error("Gagal memuat data pesanan admin:", error);
      } finally {
        if (isMounted) {
          if (!isBackground) setLoading(false);
          if (!document.hidden) {
            timeoutId = setTimeout(() => fetchOrders(true), 10000);
          }
        }
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearTimeout(timeoutId);
      } else {
        clearTimeout(timeoutId);
        fetchOrders(true);
      }
    };

    fetchOrders(false);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const mappedOrders = useMemo(() => {
    return rawOrders.map((order) => {
      const code = order.order_code || order.id;
      const customerName =
        order.customer_name || order.full_name || "Pelanggan";
      const cakeLabel = order.cake_type || "Custom Cake";
      const pickupDate = formatDateID(order.delivery_date);
      const pickupTime = formatTimeWIB(order.delivery_time);
      const mappedStatus =
        orderStatusMap[order.order_status] || order.order_status;
      const totalFormatted = formatRupiah(order.total_amount);

      return {
        id: code,
        uuid: order.id,
        name: customerName,
        cake: cakeLabel,
        pickupDate,
        pickupTime,
        status: mappedStatus,
        rawStatus: order.order_status,
        total: totalFormatted,
        createdAt: order.created_at,
        mobile: {
          id: code,
          summary: `${customerName} • ${cakeLabel}`,
          schedule: `${pickupDate} • ${pickupTime}`,
          total: totalFormatted,
        },
      };
    });
  }, [rawOrders]);

  const { visibleOrders, totalCount } = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const rawRange = typeof range === "object" ? range.value : range;
    const daysLimit = parseInt(String(rawRange).replace(/\D/g, ""), 10) || 0;
    const cutoffTime =
      daysLimit > 0 ? new Date() - daysLimit * 24 * 60 * 60 * 1000 : 0;

    // const rawCake = type of cakeType === "object" ? cakeType.value : cakeType;
    // const isAllCake =
    //   !rawCake || String(rawCake).toLowerCase().includes("semua");

    const filtered = mappedOrders.filter((item) => {
      const statusLabel = (STATUS_LABELS[item.status] || "").toLowerCase();
      const matchQuery =
        !q ||
        String(item.id).toLowerCase().includes(q) ||
        String(item.name).toLowerCase().includes(q) ||
        String(item.cake).toLowerCase().includes(q) ||
        statusLabel.includes(q);

      const matchRange =
        !cutoffTime ||
        !item.createdAt ||
        new Date(item.createdAt).getTime() >= cutoffTime;

      const matchCake = matchesCakeTypeFilter(item.cake, cakeType);

      const matchStatus =
        !statusFilter ||
        ["all", "sort_asc", "sort_desc"].includes(statusFilter) ||
        item.status === statusFilter;

      return matchQuery && matchRange && matchCake && matchStatus;
    });

    const sorted =
      statusFilter === "sort_asc"
        ? [...filtered].sort(
            (a, b) =>
              (STATUS_SORT_ORDER[a.status] ?? 99) -
              (STATUS_SORT_ORDER[b.status] ?? 99),
          )
        : statusFilter === "sort_desc"
          ? [...filtered].sort(
              (a, b) =>
                (STATUS_SORT_ORDER[b.status] ?? 0) -
                (STATUS_SORT_ORDER[a.status] ?? 0),
            )
          : filtered;

    const startIdx = (page - 1) * pageSize;
    return {
      visibleOrders: sorted.slice(startIdx, startIdx + pageSize),
      totalCount: sorted.length,
    };
  }, [
    mappedOrders,
    debouncedQuery,
    range,
    cakeType,
    statusFilter,
    page,
    pageSize,
  ]);

  const handleToggleStatusSort = () => {
    setStatusFilter((prev) =>
      prev === "sort_asc"
        ? "sort_desc"
        : prev === "sort_desc"
          ? "all"
          : "sort_asc",
    );
    setPage(1);
  };

  const computedOrderStats = useMemo(() => {
    const counts = statusCounts ?? {
      total_all: mappedOrders.length,
      need_confirmation: mappedOrders.filter(
        (o) => o.rawStatus === "pending_confirmation",
      ).length,
      waiting_payment: mappedOrders.filter(
        (o) => o.rawStatus === "pending_payment",
      ).length,
      in_production: mappedOrders.filter((o) => o.rawStatus === "in_production")
        .length,
      ready: mappedOrders.filter((o) =>
        ["ready", "completed"].includes(o.rawStatus),
      ).length,
    };

    return [
      {
        id: "total-all",
        title: "Total pesanan",
        value: String(counts.total_all ?? 0),
        subtitle: "Semua pesanan masuk",
      },
      {
        id: "need-confirmation",
        title: "Perlu konfirmasi",
        value: String(counts.need_confirmation ?? 0),
        subtitle: "Cek desain & konfirmasi harga",
      },
      {
        id: "waiting-payment",
        title: "Menunggu bayar",
        value: String(counts.waiting_payment ?? 0),
        subtitle: "Tagihan sudah dikirim",
      },
      {
        id: "in-production",
        title: "Diproses",
        value: String(counts.in_production ?? 0),
        subtitle: "Sedang dibuat tim dapur",
      },
      {
        id: "ready",
        title: "Siap / Selesai",
        value: String(counts.ready ?? 0),
        subtitle: "Siap diambil atau selesai",
      },
    ];
  }, [statusCounts, mappedOrders]);

  return (
    <AdminLayout
      activeKey="pesanan"
      onNavigate={onNavigate}
      onLogout={onLogout}
      animateSidebar={animateSidebar}
    >
      <div className="flex flex-col gap-4 lg:block">
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-4 lg:gap-y-0">
          <h1 className="font-display text-[32px] leading-[normal] text-primary lg:col-start-1 lg:row-start-1 lg:text-5xl lg:leading-[1.45]">
            Semua pesanan
          </h1>
          <p className="text-xs leading-[normal] text-primary lg:col-span-2 lg:row-start-2 lg:mt-0.5 lg:text-base lg:leading-[1.45]">
            Kelola pesanan masuk, konfirmasi harga, dan pantau produksi tanpa
            rekap manual.
          </p>
          <button
            type="button"
            onClick={() => exportOrdersCsv(mappedOrders)}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:col-start-2 lg:row-start-1 lg:w-[197px] lg:justify-start lg:self-end lg:py-3 lg:text-left lg:font-semibold lg:leading-5 lg:tracking-[0.14px]"
          >
            <span className="lg:flex-1">Unduh Rekap</span>
            <span aria-hidden="true" className="lg:hidden">
              ↓
            </span>
            <span className="relative hidden h-[14.375px] w-[11.25px] shrink-0 lg:block">
              <span className="absolute inset-[-6.52%_-8.33%]">
                <img
                  alt=""
                  src={downloadIcon}
                  className="block size-full max-w-none"
                />
              </span>
            </span>
          </button>
        </div>

        <section
          aria-label="Ringkasan status pesanan"
          className={`admin-stagger grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[26px] lg:gap-4 xl:grid-cols-5 transition-opacity ${
            loading ? "opacity-70" : "opacity-100"
          }`}
        >
          {computedOrderStats.map(({ id, ...stat }) => (
            <StatCard key={id} {...stat} />
          ))}
        </section>

        <section className="flex flex-col gap-4 lg:mt-4 lg:rounded-2xl lg:bg-accent lg:p-4">
          <div className="flex flex-col gap-4 xl:grid xl:grid-cols-[minmax(260px,1fr)_minmax(0,1.5fr)]">
            <SearchInput
              label="Cari pesanan"
              placeholder="Cari nomor pesanan, nama, atau tema..."
              mobilePlaceholder="Cari nomor, nama, atau tema…"
              value={query}
              onChange={setQuery}
            />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:gap-4">
              <FilterSelect
                label="rentangWaktu"
                value={range}
                options={rangeOptions}
                onChange={(val) => {
                  setRange(val);
                  setPage(1);
                }}
                className="w-full min-w-0"
              />
              <FilterSelect
                label="jenisKue"
                value={cakeType}
                options={cakeTypeOptions}
                onChange={(val) => {
                  setCakeType(val);
                  setPage(1);
                }}
                className="w-full min-w-0"
              />
              <FilterSelect
                label="statusPesanan"
                value={statusFilter}
                options={statusSortOptions}
                onChange={(val) => {
                  setStatusFilter(val);
                  setPage(1);
                }}
                className="col-span-2 w-full min-w-0 sm:col-span-1"
              />
            </div>
          </div>

          <div
            className={`flex flex-col gap-2.5 rounded-2xl bg-accent px-3 py-4 lg:contents transition-opacity ${
              loading ? "opacity-70" : "opacity-100"
            }`}
          >
            <OrdersTable
              orders={visibleOrders}
              statusSort={
                statusFilter === "sort_asc"
                  ? "asc"
                  : statusFilter === "sort_desc"
                    ? "desc"
                    : "none"
              }
              onToggleStatusSort={handleToggleStatusSort}
              onViewOrder={(orderId) => onNavigate?.("detail-pesanan", orderId)}
            />
            <Pagination
              page={page}
              pageSize={pageSize}
              total={totalCount}
              onPageChange={setPage}
            />
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
