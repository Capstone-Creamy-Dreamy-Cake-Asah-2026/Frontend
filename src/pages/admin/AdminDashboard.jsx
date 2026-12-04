import { useState } from 'react';
import arrowCta from '../../assets/admin/arrow-cta.svg';
import AdminLayout from '../../components/admin/AdminLayout';
import FavoriteCakesChart from '../../components/admin/FavoriteCakesChart';
import FilterSelect from '../../components/admin/FilterSelect';
import OrderTrendChart from '../../components/admin/OrderTrendChart';
import RecentOrdersTable from '../../components/admin/RecentOrdersTable';
import ReminderPanel from '../../components/admin/ReminderPanel';
import StatCard from '../../components/admin/StatCard';
import {
    cakeTypeOptions,
    favoriteCakes,
    orderTrend,
    rangeOptions,
    recentOrders,
    reminders,
    statCards,
} from '../../data/adminDashboard';

export default function AdminDashboard({ onNavigate }) {
    const [range, setRange] = useState(rangeOptions[0]);
    const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);

    return (
        <AdminLayout activeKey="dashboard" onNavigate={onNavigate}>
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <h1 className="font-display text-5xl leading-[1.45] text-primary">Selamat pagi, tim Creamy!</h1>
                <button
                    type="button"
                    onClick={() => onNavigate?.('pesanan')}
                    className="flex w-56 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-primary-hover px-6 py-3 text-left text-sm font-semibold leading-5 tracking-[0.14px] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <span className="flex-1">Lihat Semua Pesanan</span>
                    <img alt="" src={arrowCta} />
                </button>
            </div>

            <section aria-label="Ringkasan hari ini" className="mt-[26px] grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map(({ id, ...card }) => (
                    <StatCard key={id} {...card} />
                ))}
            </section>

            <section className="mt-5 flex flex-col gap-4 rounded-2xl bg-primary p-4">
                <div className="flex flex-wrap justify-end gap-4">
                    <FilterSelect label="Rentang waktu" value={range} options={rangeOptions} onChange={setRange} />
                    <FilterSelect label="Jenis kue" value={cakeType} options={cakeTypeOptions} onChange={setCakeType} />
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <OrderTrendChart title={orderTrend.title} range={orderTrend.range} days={orderTrend.days} />
                    <FavoriteCakesChart title="Custom Favorit" items={favoriteCakes} />
                </div>

                <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                    <RecentOrdersTable
                        title="Pesanan terbaru"
                        orders={recentOrders}
                        onViewOrder={() => onNavigate?.('detail-pesanan')}
                    />
                    <ReminderPanel title="Pengingat" items={reminders} />
                </div>
            </section>
        </AdminLayout>
    );
}