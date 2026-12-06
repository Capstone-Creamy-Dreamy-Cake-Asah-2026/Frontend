import { useState } from 'react';
import downloadIcon from '../../assets/admin/download.svg';
import AdminLayout from '../../components/admin/AdminLayout';
import FilterSelect from '../../components/admin/FilterSelect';
import OrdersTable from '../../components/admin/OrdersTable';
import Pagination from '../../components/admin/Pagination';
import SearchInput from '../../components/admin/SearchInput';
import StatCard from '../../components/admin/StatCard';
import { cakeTypeOptions, rangeOptions } from '../../data/adminDashboard';
import { orderStats, orders, PAGE_SIZE, TOTAL_ORDERS } from '../../data/adminPesanan';
import exportOrdersCsv from '../../utils/exportOrdersCsv';

export default function AdminPesanan({ onNavigate }) {
  const [query, setQuery] = useState('');
  const [range, setRange] = useState(rangeOptions[0]);
  const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);
  const [page, setPage] = useState(1);

  return (
    <AdminLayout activeKey="pesanan" onNavigate={onNavigate}>
      <div className="flex flex-col gap-4 lg:block">
        <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-4 lg:gap-y-3">
          <div>
            <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
              Semua pesanan
            </h1>
            <p className="mt-1 text-xs leading-[normal] text-primary sm:text-sm lg:mt-0.5 lg:text-base lg:leading-[1.45]">
              Kelola pesanan masuk, konfirmasi harga, dan pantau produksi tanpa rekap manual.
            </p>
          </div>
          <button
            type="button"
            onClick={() => exportOrdersCsv(orders)}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:w-[197px] lg:justify-start lg:py-3 lg:text-left lg:font-semibold lg:leading-5 lg:tracking-[0.14px]"
          >
            <span className="lg:flex-1">Unduh Rekap</span>
            <span className="relative h-[14.375px] w-[11.25px] shrink-0">
              <span className="absolute inset-[-6.52%_-8.33%]">
                <img alt="" src={downloadIcon} className="block size-full max-w-none" />
              </span>
            </span>
          </button>
        </div>

        <section
          aria-label="Ringkasan status pesanan"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[26px] lg:gap-4 xl:grid-cols-5"
        >
          {orderStats.map(({ id, ...stat }) => (
            <StatCard key={id} {...stat} />
          ))}
        </section>

        <section className="flex flex-col gap-3 rounded-2xl bg-accent p-3.5 sm:p-4 lg:mt-5 lg:gap-4">
          <div className="grid min-w-0 grid-cols-1 gap-2.5 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-4">
            <SearchInput
              label="Cari pesanan"
              placeholder="Cari nomor pesanan, nama, atau tema..."
              value={query}
              onChange={setQuery}
            />
            <div className="flex min-w-0 gap-2 sm:gap-3 lg:gap-4">
              <FilterSelect
                label="Rentang waktu"
                value={range}
                options={rangeOptions}
                onChange={setRange}
                className="min-w-0 flex-1 md:w-[200px] md:flex-none lg:w-[250px]"
              />
              <FilterSelect
                label="Jenis kue"
                value={cakeType}
                options={cakeTypeOptions}
                onChange={setCakeType}
                className="min-w-0 flex-1 md:w-[200px] md:flex-none lg:w-[250px]"
              />
            </div>
          </div>

          <OrdersTable orders={orders} onViewOrder={() => onNavigate?.('detail-pesanan')} />

          <Pagination page={page} pageSize={PAGE_SIZE} total={TOTAL_ORDERS} onPageChange={setPage} />
        </section>
      </div>
    </AdminLayout>
  );
}
