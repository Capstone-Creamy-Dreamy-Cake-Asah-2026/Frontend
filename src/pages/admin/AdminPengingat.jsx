import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import AutomationSettingsCard from "../../components/admin/AutomationSettingsCard";
import FilterSelect from "../../components/admin/FilterSelect";
import Notice from "../../components/admin/Notice";
import Pagination from "../../components/admin/Pagination";
import StatCard from "../../components/admin/StatCard";
import UpcomingMomentsTable from "../../components/admin/UpcomingMomentsTable";
import { rangeOptions } from "../../data/adminDashboard";
import {
  PAGE_SIZE,
  automationDefaults,
  statusOptions,
} from "../../data/adminPengingat";
import {
  getRetentionSettings,
  getRetentionStats,
  getUpcomingReminders,
  updateReminderFollowup,
  updateRetentionSettings,
} from "../../services/adminPengingat";

function formatScheduledDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const toApiTime = (t) => String(t).slice(0, 5).replace(".", ":");
const toUiTime = (t) => `${toApiTime(t)} WIB`;

function mapStatusFilterToApi(selectedStatus) {
  const raw =
    typeof selectedStatus === "object"
      ? selectedStatus?.value || selectedStatus?.label
      : selectedStatus;

  if (!raw) return "all";
  const normalized = String(raw).trim().toLowerCase();

  if (
    normalized === "all" ||
    normalized === "status" ||
    normalized.includes("semua")
  )
    return "all";
  if (
    normalized === "scheduled" ||
    normalized === "pending" ||
    normalized.includes("terjadwal") ||
    normalized.includes("menunggu")
  )
    return "scheduled";
  if (normalized === "sent" || normalized.includes("terkirim")) return "sent";
  if (normalized === "contacted" || normalized.includes("dihubungi"))
    return "contacted";

  return raw;
}

export default function AdminPengingat({
  onNavigate,
  onLogout,
  animateSidebar,
}) {
  const [range, setRange] = useState(rangeOptions[0]);
  const [status, setStatus] = useState(statusOptions[0]);
  const [page, setPage] = useState(1);

  const [statsData, setStatsData] = useState(null);
  const [remindersData, setRemindersData] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
  });

  const [settings, setSettings] = useState(automationDefaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // 1. Load Stats & Settings saat mount
  useEffect(() => {
    let isMounted = true;

    async function loadInitialMeta() {
      try {
        const [statsRes, settingsRes] = await Promise.all([
          getRetentionStats().catch(() => null),
          getRetentionSettings().catch(() => null),
        ]);

        if (!isMounted) return;

        if (statsRes) {
          setStatsData(statsRes);
        }

        if (settingsRes) {
          setSettings((prev) => ({
            ...prev,
            sendBeforeDays:
              settingsRes.send_before_days ??
              settingsRes.sendBeforeDays ??
              prev.sendBeforeDays,
            sendTime: toUiTime(
              settingsRes.send_time ?? settingsRes.sendTime ?? prev.sendTime,
            ),
            channel: settingsRes.channel ?? prev.channel,
            messageTemplate:
              settingsRes.message_template ??
              settingsRes.messageTemplate ??
              prev.messageTemplate,
          }));
        }
      } catch (error) {
        console.error("Gagal memuat metadata retensi:", error);
      }
    }

    loadInitialMeta();
    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Load Daftar Pengingat Momen (berdasarkan page & status)
  useEffect(() => {
    let isMounted = true;

    async function loadReminders() {
      try {
        const statusParam = mapStatusFilterToApi(status);
        const res = await getUpcomingReminders({
          page,
          limit: PAGE_SIZE,
          ...(statusParam !== "all" ? { status: statusParam } : {}),
        });

        if (!isMounted) return;

        const rows = Array.isArray(res) ? res : res?.data || [];
        const meta = res?.pagination || {
          page,
          limit: PAGE_SIZE,
          total: rows.length,
          totalPages: Math.max(1, Math.ceil(rows.length / PAGE_SIZE)),
        };

        setRemindersData(rows);
        setPagination(meta);
      } catch (error) {
        if (isMounted) {
          console.error("Gagal memuat daftar pengingat:", error);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadReminders();

    return () => {
      isMounted = false;
    };
  }, [page, status]);

  // 3. Mapping 3 Kartu KPI Atas
  const mappedStats = useMemo(() => {
    const scheduled7Days = Number(statsData?.scheduled_7_days ?? 0);
    const sentThisMonth = Number(statsData?.sent_this_month ?? 0);
    const agreedCustomers = Number(statsData?.agreed_customers ?? 0);

    return [
      {
        id: "scheduled-7-days",
        title: "Terjadwal 7 hari ke depan",
        value: String(scheduled7Days),
        subtitle: "Pengingat momen mendatang",
      },
      {
        id: "sent-this-month",
        title: "Terkirim bulan ini",
        value: String(sentThisMonth),
        subtitle: "Notifikasi otomatis berhasil",
      },
      {
        id: "agreed-customers",
        title: "Pelanggan setuju",
        value: String(agreedCustomers),
        subtitle: "Terdaftar menerima pengingat",
      },
    ];
  }, [statsData]);

  // 4. Filter Rentang Waktu & Mapping Tabel sesuai struktur UpcomingMomentsTable
  const mappedMoments = useMemo(() => {
    const rawRange =
      typeof range === "object" ? range?.value || range?.label : range;
    const normalizedRange = String(rawRange || "").toLowerCase();
    const isAllRange =
      !normalizedRange ||
      normalizedRange.includes("semua") ||
      normalizedRange.includes("terakhir");

    const daysLimit = !isAllRange
      ? parseInt(normalizedRange.replace(/\D/g, ""), 10) || 0
      : 0;

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const maxTime =
      daysLimit > 0 ? now.getTime() + daysLimit * 24 * 60 * 60 * 1000 : 0;

    return remindersData
      .filter((item) => {
        if (!maxTime || !item.scheduled_date) return true;
        const schedTime = new Date(item.scheduled_date).getTime();
        if (Number.isNaN(schedTime)) return true;
        return schedTime <= maxTime;
      })
      .map((item) => {
        const name = item.customer_name || "Pelanggan";
        const email = item.customer_email || "-";
        const occasion = item.occasion_name || "Momen Spesial";
        const formattedDate = formatScheduledDate(item.scheduled_date);
        const lastPurchase = `${item.last_purchase || "Custom Cake"} (${occasion} • ${formattedDate})`;

        const isSent = item.email_status === "sent";
        const statusLabel = isSent
          ? "Terkirim"
          : item.status_badge || "Terjadwal";
        const tone = isSent ? "sent" : "scheduled";

        return {
          id: item.id,
          name,
          email,
          lastPurchase,
          tone,
          statusLabel,
          mobile: {
            name,
            email,
            lastPurchase,
            statusLabel,
          },
        };
      });
  }, [remindersData, range]);

  // 5. Simpan Pengaturan Otomatisasi (PUT /admin/retention/settings)
  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const payload = {
        sendBeforeDays: Number(
          settings.sendBeforeDays ?? settings.send_before_days ?? 7,
        ),
        sendTime: toApiTime(settings.sendTime ?? "09:00"),
        channel: settings.channel ?? "email",
        messageTemplate:
          settings.messageTemplate ?? settings.message_template ?? "",
      };

      const updated = await updateRetentionSettings(payload);
      if (updated) {
        setSettings((prev) => ({
          ...prev,
          sendBeforeDays: updated.send_before_days ?? payload.sendBeforeDays,
          sendTime: toUiTime(
            updated.send_time ?? updated.sendTime ?? payload.sendTime,
          ),
          channel: updated.channel ?? payload.channel,
          messageTemplate: updated.message_template ?? payload.messageTemplate,
        }));
      }
      setAnnouncement("Pengaturan pengingat berhasil disimpan.");
    } catch (error) {
      console.error("Gagal menyimpan pengaturan pengingat:", error);
      setAnnouncement(
        error.response?.data?.message ||
          "Gagal menyimpan pengaturan pengingat.",
      );
    } finally {
      setSaving(false);
    }
  };

  // 6. Update Status Follow-up Admin (PATCH /admin/retention/reminders/:id/followup)
  const handleFollowupChange = async (id, nextStatus) => {
    try {
      await updateReminderFollowup(id, nextStatus);
      setRemindersData((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, admin_followup_status: nextStatus }
            : item,
        ),
      );
      setAnnouncement("Status tindak lanjut berhasil diperbarui.");
    } catch (error) {
      console.error("Gagal memperbarui status tindak lanjut:", error);
    }
  };

  return (
    <AdminLayout
      activeKey="pengingat"
      onNavigate={onNavigate}
      showAccountFooter
      onLogout={onLogout}
      animateSidebar={animateSidebar}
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
              {mappedStats.map(({ id, ...stat }, index) => (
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
                  onChange={(val) => {
                    setLoading(true);
                    setStatus(val);
                    setPage(1);
                  }}
                  className="w-full"
                />
              </div>

              <div
                className={`transition-opacity ${loading ? "opacity-60" : "opacity-100"}`}
              >
                <UpcomingMomentsTable
                  moments={mappedMoments}
                  loading={loading}
                  onUpdateFollowup={handleFollowupChange}
                />
              </div>

              <Pagination
                page={page}
                pageSize={pagination.limit || PAGE_SIZE}
                total={pagination.total}
                pageCount={Math.max(1, pagination.totalPages || 1)}
                itemLabel="riwayat"
                onPageChange={(nextPage) => {
                  setLoading(true);
                  setPage(nextPage);
                }}
              />
            </section>
          </div>

          <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
            <div className="order-2">
              <AutomationSettingsCard
                settings={settings}
                saving={saving}
                onChange={setSettings}
                onSave={handleSaveSettings}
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
