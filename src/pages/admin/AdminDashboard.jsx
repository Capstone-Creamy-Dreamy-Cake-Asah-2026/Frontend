import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import arrowCta from "../../assets/admin/arrow-cta.svg";
import AdminLayout from "../../components/admin/AdminLayout";
import FavoriteCakesChart from "../../components/admin/FavoriteCakesChart";
import FilterSelect from "../../components/admin/FilterSelect";
import OrderTrendChart from "../../components/admin/OrderTrendChart";
import RecentOrdersTable from "../../../src/components/admin/RecentOrdersTable";
import ReminderPanel from "../../../src/components/admin/ReminderPanel";
import StatCard from "../../../src/components/admin/StatCard";
import { cakeTypeOptions, rangeOptions } from "../../data/adminDashboard";
import { getAdminDashboard } from "../../services/adminDashboard";
import { matchesCakeTypeFilter } from "../../utils/cakeType";

const filterClass = "min-w-0 flex-1 lg:w-[250px] lg:flex-none";

const dayLabelMap = {
  Mon: "Sen",
  Tue: "Sel",
  Wed: "Rab",
  Thu: "Kam",
  Fri: "Jum",
  Sat: "Sab",
  Sun: "Min",
};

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

function formatIndonesianDate(isoString) {
  if (!isoString) return "-";
  return new Date(isoString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTrendRange(trends) {
  if (!trends || trends.length === 0) return "";
  const firstDate = new Date(trends[0].date);
  const lastDate = new Date(trends[trends.length - 1].date);

  const startDay = firstDate.getDate();
  const endFormatted = lastDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return `${startDay}–${endFormatted}`;
}

export default function AdminDashboard({
  onNavigate,
  onLogout,
  animateSidebar,
}) {
  const [range, setRange] = useState(rangeOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadAdminDashboard(isBackground = false) {
      if (!isBackground) setLoading(true);
      try {
        const rawRange = typeof range === "object" ? range.value : range;
        const daysParam =
          parseInt(String(rawRange).replace(/\D/g, ""), 10) || 7;

        const rawCake =
          typeof cakeType === "object" ? cakeType.value : cakeType;
        const cakeTypeParam =
          !rawCake || String(rawCake).toLowerCase().includes("semua")
            ? "all"
            : rawCake;

        const res = await getAdminDashboard({
          days: daysParam,
          cakeType: cakeTypeParam,
        });

        const payload = res?.summary
          ? res
          : res?.data?.summary
            ? res.data
            : res?.data?.data;

        if (isMounted && payload) {
          setDashboardData(payload);
        }
      } catch (error) {
        console.error("Gagal memuat data dashboard admin:", error);
      } finally {
        if (isMounted && !isBackground) {
          setLoading(false);
        }
      }
    }

    loadAdminDashboard(false);

    const intervalId = setInterval(() => {
      if (!document.hidden) {
        loadAdminDashboard(true);
      }
    }, 10000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [range, cakeType]);

  // 1. Kartu KPI Atas (Fallback 0 saat loading)
  const mappedStatCards = useMemo(() => {
    const summary = dashboardData?.summary;
    const ordersToday = summary?.ordersToday ?? {
      total: 0,
      waitingConfirmation: 0,
    };
    const needPreparation = summary?.needPreparation ?? { total: 0 };
    const incomingPayments = summary?.incomingPayments ?? {
      totalAmount: 0,
      paidOrdersCount: 0,
    };
    const returningCustomers = summary?.returningCustomers ?? {
      percentage: 0,
      totalCustomersThisMonth: 0,
    };

    const formattedRevenue = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    })
      .format(incomingPayments.totalAmount || 0)
      .replace(/\s/g, "");

    return [
      {
        id: "orders-today",
        title: "Pesanan Hari ini",
        value: String(ordersToday.total),
        subtitle: `${ordersToday.waitingConfirmation} menunggu konfirmasi`,
      },
      {
        id: "need-preparation",
        title: "Perlu disiapkan",
        value: String(needPreparation.total),
        subtitle: "Pengambilan hari ini",
      },
      {
        id: "incoming-payments",
        title: "Pembayaran masuk",
        value: formattedRevenue,
        subtitle: `Dari ${incomingPayments.paidOrdersCount} pesanan lunas`,
      },
      {
        id: "returning-customers",
        title: "Pelanggan kembali",
        value: `${returningCustomers.percentage}%`,
        subtitle: `Dari ${returningCustomers.totalCustomersThisMonth} pelanggan bulan ini`,
      },
    ];
  }, [dashboardData]);

  // 2. Grafik Tren Pesanan
  const mappedOrderTrend = useMemo(() => {
    const trends = dashboardData?.analytics?.orderTrends ?? [];

    return {
      title: "Tren pesanan",
      range: formatTrendRange(trends),
      days: trends.map((item, idx) => {
        const indoDay = dayLabelMap[item.day_label] || item.day_label;
        return {
          id: item.date || idx,
          day: indoDay,
          label: indoDay,
          count: item.order_count,
          value: item.order_count,
          isCurrent: idx === trends.length - 1,
        };
      }),
    };
  }, [dashboardData]);

  // 3. Chart Custom Favorit
  const mappedFavoriteCakes = useMemo(() => {
    const favorites = dashboardData?.analytics?.favoriteCakes ?? [];
    const chipClasses = [
      "bg-[#7A2D33] text-white",
      "bg-[#D9535E] text-white",
      "bg-[#FCE7E8] text-[#7A2D33]",
    ];

    return favorites.map((item, idx) => ({
      name: item.label,
      orders: item.orderCount,
      percent: item.percentage,
      chipClass: chipClasses[idx % chipClasses.length],
    }));
  }, [dashboardData]);

  // 4. Tabel Pesanan Terbaru (diselaraskan dengan matchesCakeTypeFilter)
  const mappedRecentOrders = useMemo(() => {
    const orders = dashboardData?.recentOrders ?? [];

    return orders
      .filter((order) => matchesCakeTypeFilter(order.cake_type, cakeType))
      .map((order) => {
        const formattedPickup = formatIndonesianDate(order.delivery_date);
        return {
          id: order.order_code,
          uuid: order.id,
          name: order.customer_name,
          cake: order.cake_type,
          pickup: formattedPickup,
          status: orderStatusMap[order.order_status] || order.order_status,
          mobile: {
            id: order.order_code,
            summary: `${order.customer_name} • ${order.cake_type}`,
          },
        };
      });
  }, [dashboardData, cakeType]);

  // 5. Panel Pengingat
  const mappedReminders = useMemo(() => {
    const rem = dashboardData?.reminders ?? {
      unconfirmedPricesCount: 0,
      tomorrowRemindersCount: 0,
    };

    return [
      {
        id: "unconfirmed-prices",
        title: `${rem.unconfirmedPricesCount} harga belum dikonfirmasi`,
        description: "Tinjau desain sebelum mengirim tagihan ke pelanggan.",
      },
      {
        id: "tomorrow-reminders",
        title: `${rem.tomorrowRemindersCount} pengingat momen spesial`,
        description: "Dijadwalkan terkirim besok melalui email dan aplikasi.",
      },
    ];
  }, [dashboardData]);

  return (
    <AdminLayout
      activeKey="dashboard"
      onNavigate={onNavigate}
      onLogout={onLogout}
      animateSidebar={animateSidebar}
    >
      <div className="flex flex-col gap-4 lg:block">
        <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-4 lg:gap-y-3">
          <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
            Selamat pagi, tim Creamy!
          </h1>
          <button
            type="button"
            onClick={() => onNavigate?.("pesanan")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7E2F36] px-[24px] py-[12px] text-[14px] font-semibold leading-[20px] tracking-[0.14px] text-white transition-colors hover:bg-[#9B3842] lg:w-auto"
          >
            <span className="flex-1 text-center">Lihat Semua Pesanan</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 lg:hidden" />
            <img alt="" src={arrowCta} className="hidden lg:block" />
          </button>
        </div>

        <section
          aria-label="Ringkasan hari ini"
          className={`admin-stagger data-reveal grid grid-cols-2 gap-3 transition-opacity lg:mt-[26px] lg:gap-4 xl:grid-cols-4 ${
            loading ? "opacity-70" : "opacity-100"
          }`}
        >
          {mappedStatCards.map(({ id, ...card }) => (
            <StatCard key={id} {...card} />
          ))}
        </section>

        <section className="flex flex-col gap-4 lg:mt-5 lg:rounded-2xl lg:bg-primary lg:p-4">
          <div className="flex min-w-0 gap-2 lg:flex-wrap lg:flex-nowrap lg:items-center lg:justify-end lg:gap-4">
            <a
              href="http://creamydreamy-analytics.vercel.app"
              className="hidden min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-primary/80 bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex lg:mr-auto"
            >
              Lihat Analisis Lebih Detail
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
            <FilterSelect
              label="Rentang waktu"
              value={range}
              options={rangeOptions}
              onChange={setRange}
              className={filterClass}
            />
            <FilterSelect
              label="Jenis kue"
              value={cakeType}
              options={cakeTypeOptions}
              onChange={setCakeType}
              className={filterClass}
            />
          </div>

          <div
            className={`admin-stagger grid grid-cols-1 gap-4 transition-opacity lg:grid-cols-2 ${
              loading ? "opacity-70" : "opacity-100"
            }`}
          >
            <OrderTrendChart
              title={mappedOrderTrend.title}
              range={mappedOrderTrend.range}
              days={mappedOrderTrend.days}
            />
            <FavoriteCakesChart
              title="Custom Favorit"
              items={mappedFavoriteCakes}
            />
          </div>

          <a
            href="http://creamydreamy-analytics.vercel.app"
            className="inline-flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-primary bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            Lihat Analisis Lebih Detail
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </a>

          <div
            className={`admin-stagger flex flex-col gap-4 transition-opacity lg:flex-row lg:items-start ${
              loading ? "opacity-70" : "opacity-100"
            }`}
          >
            <RecentOrdersTable
              title="Pesanan terbaru"
              orders={mappedRecentOrders}
              onViewOrder={(order) => onNavigate?.("detail-pesanan", order)}
              onViewAll={() => onNavigate?.("pesanan")}
            />
            <ReminderPanel title="Pengingat" items={mappedReminders} />
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
