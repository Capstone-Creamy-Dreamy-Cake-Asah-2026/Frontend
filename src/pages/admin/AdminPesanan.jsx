import { useState } from "react";
import downloadIcon from "../../assets/admin/download.svg";
import AdminLayout from "../../components/admin/AdminLayout";
import FilterSelect from "../../components/admin/FilterSelect";
import OrdersTable from "../../components/admin/OrdersTable";
import Pagination from "../../components/admin/Pagination";
import SearchInput from "../../components/admin/SearchInput";
import StatCard from "../../components/admin/StatCard";
import { cakeTypeOptions, rangeOptions } from "../../data/adminDashboard";
import {
  MOBILE_PAGE_SIZE,
  orderStats,
  orders,
  PAGE_SIZE,
  TOTAL_ORDERS,
} from "../../data/adminPesanan";
import { useIsDesktop } from "../../hooks/useMediaQuery";
import exportOrdersCsv from "../../utils/exportOrdersCsv";

const filterClass = "min-w-0 flex-1 lg:w-full";

export default function AdminPesanan({ onNavigate, onLogout, animateSidebar }) {
  const [query, setQuery] = useState('');
  const [range, setRange] = useState(rangeOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [page, setPage] = useState(1);
  const isDesktop = useIsDesktop();

  return (
    <AdminLayout activeKey="pesanan" onNavigate={onNavigate}>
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
            onClick={() => exportOrdersCsv(orders)}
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
          className="admin-stagger grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[26px] lg:gap-4 xl:grid-cols-5"
        >
          {orderStats.map(({ id, ...stat }) => (
            <StatCard key={id} {...stat} />
          ))}
        </section>

        <section className="flex flex-col gap-4 lg:mt-4 lg:rounded-2xl lg:bg-accent lg:p-4">
          <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2">
            <SearchInput
              label="Cari pesanan"
              placeholder="Cari nomor pesanan, nama, atau tema..."
              mobilePlaceholder="Cari nomor, nama, atau tema…"
              value={query}
              onChange={setQuery}
            />
            <div className="flex gap-2 lg:grid lg:grid-cols-2 lg:gap-4">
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
          </div>

          <div className="flex flex-col gap-2.5 rounded-2xl bg-accent px-3 py-4 lg:contents">
            <OrdersTable
              orders={orders}
              onViewOrder={() => onNavigate?.("detail-pesanan")}
            />
            <Pagination
              page={page}
              pageSize={isDesktop ? PAGE_SIZE : MOBILE_PAGE_SIZE}
              total={TOTAL_ORDERS}
              onPageChange={setPage}
            />
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
