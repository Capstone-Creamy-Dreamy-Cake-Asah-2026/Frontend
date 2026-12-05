import logoObject from '../../assets/admin/logo-object.png';
import ikonDashboardActive from '../../assets/admin/ikon-dashboard.svg';
import ikonDashboardIdle from '../../assets/admin/ikon-dashboard-idle.svg';
import ikonPesananIdle from '../../assets/admin/ikon-pesanan.svg';
import ikonPesananActive from '../../assets/admin/ikon-pesanan-active.svg';
import ikonGaleriIdle from '../../assets/admin/ikon-galeri.svg';
import ikonGaleriActive from '../../assets/admin/ikon-galeri-active.svg';
import ikonPengingatIdle from '../../assets/admin/ikon-pengingat.svg';
import ikonPengingatActive from '../../assets/admin/ikon-pengingat-active.svg';
import ikonLogout from '../../assets/admin/ikon-logout.svg';
import { navItems } from '../../data/adminDashboard';

const icons = {
    dashboard: { idle: ikonDashboardIdle, active: ikonDashboardActive },
    pesanan: { idle: ikonPesananIdle, active: ikonPesananActive },
    galeri: { idle: ikonGaleriIdle, active: ikonGaleriActive },
    pengingat: { idle: ikonPengingatIdle, active: ikonPengingatActive },
};

const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface';

export default function AdminSidebar({ activeKey, onNavigate, showAccountFooter = false, onLogout }) {
    return (
        <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col overflow-y-auto bg-primary lg:flex">
            <div className="relative h-36 shrink-0">
                <div className="absolute left-[18px] top-[31px] h-[42px] w-[34px]">
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <img
                            alt=""
                            src={logoObject}
                            className="absolute left-[0.19%] top-[0.15%] h-[99.79%] w-[99.62%] max-w-none"
                        />
                    </div>
                </div>
                <p className="absolute left-16 top-5 w-40 font-display text-[28px] leading-[1.45] text-white">
                    Creamy Dreamy
                </p>
                <p className="absolute left-16 top-[61px] w-[152px] text-[11px] font-bold leading-[1.45] text-surface">
                    ADMIN STUDIO
                </p>
            </div>

            <nav aria-label="Navigasi admin">
                <ul className="flex flex-col gap-4 px-4">
                    {navItems.map(({ key, label }) => {
                        const isActive = key === activeKey;
                        const icon = isActive ? icons[key].active : icons[key].idle;

                        return (
                            <li key={key}>
                                <button
                                    type="button"
                                    onClick={() => onNavigate?.(key)}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-sm font-bold ${focusClass} ${isActive ? 'bg-surface text-primary' : 'text-white'
                                        }`}
                                >
                                    <img alt="" src={icon} className="size-5 shrink-0" />
                                    <span className="whitespace-nowrap">{label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {showAccountFooter && (
                <div className="mt-auto px-4 pb-[26px] pt-8">
                    <p className="mb-[33px] px-2 text-[13px] leading-[1.45] text-surface">
                        <span className="block">Kelola setiap cerita manis,</span>
                        <span className="block">dari pesanan hingga perayaan.</span>
                    </p>
                    <button
                        type="button"
                        onClick={() => onLogout?.()}
                        className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-sm font-bold text-white ${focusClass}`}
                    >
                        <img alt="" src={ikonLogout} className="size-5 shrink-0" />
                        <span className="whitespace-nowrap">Keluar dari akun</span>
                    </button>
                </div>
            )}
        </aside>
    );
}