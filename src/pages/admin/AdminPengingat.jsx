import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import AutomationSettingsCard from '../../components/admin/AutomationSettingsCard';
import FilterSelect from '../../components/admin/FilterSelect';
import Notice from '../../components/admin/Notice';
import Pagination from '../../components/admin/Pagination';
import StatCard from '../../components/admin/StatCard';
import UpcomingMomentsTable from '../../components/admin/UpcomingMomentsTable';
import { rangeOptions } from '../../data/adminDashboard';
import {
  PAGE_COUNT,
  PAGE_SIZE,
  TOTAL_HISTORY,
  automationDefaults,
  reminderStats,
  statusOptions,
  upcomingMoments,
} from '../../data/adminPengingat';

export default function AdminPengingat({ onNavigate, onLogout }) {
  const [range, setRange] = useState(rangeOptions[0]);
  const [status, setStatus] = useState(statusOptions[0]);
  const [page, setPage] = useState(1);
  const [settings, setSettings] = useState(automationDefaults);
  const [announcement, setAnnouncement] = useState('');

  const handleSave = () => {
    setAnnouncement('Pengaturan pengingat disimpan.');
  };

  return (
    <AdminLayout activeKey="pengingat" onNavigate={onNavigate} showAccountFooter onLogout={onLogout}>
      <div className="max-w-[1106px]">
        <h1 className="font-display text-5xl leading-[1.45] text-primary">Jaga setiap momen spesial</h1>
        <p className="mt-[3px] text-sm leading-[1.45] text-primary">
          Pengingat otomatis untuk pelanggan yang telah memberi persetujuan.
        </p>

        <div className="mt-[31px] grid grid-cols-1 items-start gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1fr)_382px]">
          <div className="flex min-w-0 flex-col gap-7">
            <section aria-label="Ringkasan pengingat" className="grid gap-4 sm:grid-cols-3">
              {reminderStats.map(({ id, ...stat }) => (
                <StatCard key={id} {...stat} />
              ))}
            </section>

            <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-accent p-4">
              <h2 className="text-xl font-bold leading-[1.45] text-white">Momen yang akan datang</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FilterSelect
                  label="Rentang waktu"
                  value={range}
                  options={rangeOptions}
                  onChange={setRange}
                  className="w-full"
                />
                <FilterSelect
                  label="Status pengingat"
                  value={status}
                  options={statusOptions}
                  onChange={setStatus}
                  className="w-full"
                />
              </div>

              <UpcomingMomentsTable moments={upcomingMoments} />

              <Pagination
                page={page}
                pageSize={PAGE_SIZE}
                total={TOTAL_HISTORY}
                pageCount={PAGE_COUNT}
                itemLabel="riwayat"
                onPageChange={setPage}
              />
            </section>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <AutomationSettingsCard settings={settings} onChange={setSettings} onSave={handleSave} />
            <Notice title="Privasi tetap utama">
              <p>Hanya kirim ke pelanggan yang setuju.</p>
              <p>Tidak memakai integrasi WhatsApp otomatis.</p>
            </Notice>
          </div>
        </div>

        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
    </AdminLayout>
  );
}
