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
      <div className="max-w-[1114px]">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <h1 className="font-display text-5xl leading-[1.45] text-primary">Semua pesanan</h1>
          <button
            type="button"
            onClick={() => exportOrdersCsv(orders)}
            className="flex w-[197px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-primary bg-white px-6 py-3 text-left text-sm font-semibold leading-5 tracking-[0.14px] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex-1">Unduh Rekap</span>
            <span className="relative h-[14.375px] w-[11.25px] shrink-0">
              <span className="absolute inset-[-6.52%_-8.33%]">
                <img alt="" src={downloadIcon} className="block size-full max-w-none" />
              </span>
            </span>
          </button>
        </div>
        <p className="mt-0.5 text-base leading-[1.45] text-primary">
          Kelola pesanan masuk, konfirmasi harga, dan pantau produksi tanpa rekap manual.
        </p>

        <section
          aria-label="Ringkasan status pesanan"
          className="mt-[26px] grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5"
        >
          {orderStats.map(({ id, ...stat }) => (
            <StatCard key={id} {...stat} />
          ))}
        </section>

        <section className="mt-4 flex flex-col gap-4 rounded-2xl bg-accent p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <SearchInput
              label="Cari pesanan"
              placeholder="Cari nomor pesanan, nama, atau tema..."
              value={query}
              onChange={setQuery}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <FilterSelect
                label="Rentang waktu"
                value={range}
                options={rangeOptions}
                onChange={setRange}
                className="w-full"
              />
              <FilterSelect
                label="Jenis kue"
                value={cakeType}
                options={cakeTypeOptions}
                onChange={setCakeType}
                className="w-full"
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
