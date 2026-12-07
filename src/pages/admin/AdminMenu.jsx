import AdminLayout from '../../components/admin/AdminLayout';
import { mobileMenuItems } from '../../data/adminMenu';

// Halaman menu khusus mobile; di desktop navigasinya ada di sidebar.
export default function AdminMenu({ onNavigate, onLogout }) {
  return (
    <AdminLayout activeKey="menu" onNavigate={onNavigate} showFooter={false}>
      <div className="mobile-menu-enter flex flex-col gap-4 pb-8 lg:hidden">
        <nav aria-label="Menu admin" className="flex flex-col gap-4">
          {mobileMenuItems.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => onNavigate?.(key)}
              className="w-full cursor-pointer whitespace-nowrap rounded-full border border-primary bg-white px-6 py-[13px] text-center text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {label}
            </button>
          ))}
        </nav>

        <p className="text-xs leading-[normal] text-primary">
          Kelola setiap cerita manis, dari pesanan hingga perayaan.
        </p>

        <button
          type="button"
          onClick={() => onLogout?.()}
          className="w-full cursor-pointer whitespace-nowrap rounded-full bg-primary px-6 py-[13px] text-center text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Keluar dari akun
        </button>
      </div>
    </AdminLayout>
  );
}
