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

const filterClass = 'min-w-0 flex-1 lg:w-[250px] lg:flex-none';

export default function AdminDashboard({ onNavigate, onLogout, animateSidebar }) {
    const [range, setRange] = useState(rangeOptions[0]);
    const [cakeType, setCakeType] = useState(cakeTypeOptions[0]);

    return (
        <AdminLayout activeKey="dashboard" onNavigate={onNavigate} onLogout={onLogout} animateSidebar={animateSidebar}>
            <div className="flex flex-col gap-4 lg:block">
                <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-4 lg:gap-y-3">
                    <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
                        Selamat pagi, tim Creamy!
                    </h1>
                    <button
                        type="button"
                        onClick={() => onNavigate?.('pesanan')}
                        className="flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-primary px-6 py-[13px] text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:w-56 lg:justify-start lg:bg-primary-hover lg:py-3 lg:font-semibold lg:leading-5 lg:tracking-[0.14px]"
                    >
                        <span className="lg:flex-1 lg:text-left">Lihat Semua Pesanan</span>
                        <span aria-hidden="true" className="lg:hidden">
                            →
                        </span>
                        <img alt="" src={arrowCta} className="hidden lg:block" />
                    </button>
                </div>

                <section
                    aria-label="Ringkasan hari ini"
                    className="admin-stagger grid grid-cols-2 gap-3 lg:mt-[26px] lg:gap-4 xl:grid-cols-4 data-reveal"
                >
                    {statCards.map(({ id, ...card }) => (
                        <StatCard key={id} {...card} />
                    ))}
                </section>

                <section className="flex flex-col gap-4 lg:mt-5 lg:rounded-2xl lg:bg-primary lg:p-4">
                    <div className="flex min-w-0 gap-2 lg:flex-wrap lg:justify-end lg:gap-4">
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

                    <div className="admin-stagger grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <OrderTrendChart title={orderTrend.title} range={orderTrend.range} days={orderTrend.days} />
                        <FavoriteCakesChart title="Custom Favorit" items={favoriteCakes} />
                    </div>

                    <div className="admin-stagger flex flex-col gap-4 lg:flex-row lg:items-start">
                        <RecentOrdersTable
                            title="Pesanan terbaru"
                            orders={recentOrders}
                            onViewOrder={() => onNavigate?.('detail-pesanan')}
                        />
                        <ReminderPanel title="Pengingat" items={reminders} />
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}