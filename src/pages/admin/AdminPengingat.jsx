import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import AutomationSettingsCard from "../../components/admin/AutomationSettingsCard";
import FilterSelect from "../../components/admin/FilterSelect";
import Notice from "../../components/admin/Notice";
import Pagination from "../../components/admin/Pagination";
import StatCard from "../../components/admin/StatCard";
import UpcomingMomentsTable from "../../components/admin/UpcomingMomentsTable";
import { rangeOptions } from "../../data/adminDashboard";
import {
  MOBILE_PAGE_COUNT,
  PAGE_COUNT,
  PAGE_SIZE,
  TOTAL_HISTORY,
  automationDefaults,
  reminderStats,
  statusOptions,
  upcomingMoments,
} from "../../data/adminPengingat";
import { useIsDesktop } from "../../hooks/useMediaQuery";

export default function AdminPengingat({ onNavigate, onLogout }) {
  const [range, setRange] = useState(rangeOptions[0]);
  const [status, setStatus] = useState(statusOptions[0]);
  const [page, setPage] = useState(1);
  const [settings, setSettings] = useState(automationDefaults);
  const [announcement, setAnnouncement] = useState("");
  const isDesktop = useIsDesktop();

  const handleSave = () => {
    setAnnouncement("Pengaturan pengingat disimpan.");
  };

  return (
    <AdminLayout
      activeKey="pengingat"
      onNavigate={onNavigate}
      showAccountFooter
      onLogout={onLogout}
    >
      <div>
        <h1 className="font-display text-[32px] leading-[normal] text-primary lg:text-5xl lg:leading-[1.45]">
          Jaga setiap momen spesial
        </h1>
        <p className="mt-4 text-xs leading-[normal] text-primary lg:mt-[3px] lg:text-sm lg:leading-[1.45]">
          Pengingat otomatis untuk pelanggan yang telah memberi persetujuan.
        </p>

        <div className="mt-4 flex flex-col gap-4 lg:mt-[31px] lg:grid lg:grid-cols-[minmax(0,1fr)_382px] lg:items-start lg:gap-x-6 lg:gap-y-4">
          <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-7">
            <section
              aria-label="Ringkasan pengingat"
              className="admin-stagger order-1 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-4"
            >
              {reminderStats.map(({ id, ...stat }, index) => (
                <StatCard
                  key={id}
                  {...stat}
                  className={index === 2 ? "col-span-2 sm:col-span-1" : ""}
                />
              ))}
            </section>

            <section className="order-4 flex min-w-0 flex-col gap-2.5 rounded-2xl bg-accent px-3 py-4 lg:gap-4 lg:p-4">
              <h2 className="text-lg font-bold leading-[normal] text-white lg:text-xl lg:leading-[1.45]">
                Momen yang akan datang
              </h2>

              <div className="grid grid-cols-2 gap-2 lg:gap-4">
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
                pageCount={isDesktop ? PAGE_COUNT : MOBILE_PAGE_COUNT}
                itemLabel="riwayat"
                onPageChange={setPage}
              />
            </section>
          </div>

          <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
            <div className="order-2">
              <AutomationSettingsCard
                settings={settings}
                onChange={setSettings}
                onSave={handleSave}
              />
            </div>
            <div className="order-3">
              <Notice title="Privasi tetap utama">
                <p>
                  <span>Hanya kirim ke pelanggan yang setuju.</span>{" "}
                  <span className="lg:block">
                    Tidak memakai integrasi WhatsApp otomatis.
                  </span>
                </p>
              </Notice>
            </div>
          </div>
        </div>

        <p role="status" className="sr-only">
          {announcement}
        </p>
      </div>
    </AdminLayout>
  );
}
