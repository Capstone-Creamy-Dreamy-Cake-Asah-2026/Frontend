import logoObject from "../../assets/admin/logo-object.png";
import ikonDashboardActive from "../../assets/admin/ikon-dashboard.svg";
import ikonDashboardIdle from "../../assets/admin/ikon-dashboard-idle.svg";
import ikonPesananIdle from "../../assets/admin/ikon-pesanan.svg";
import ikonPesananActive from "../../assets/admin/ikon-pesanan-active.svg";
import ikonGaleriIdle from "../../assets/admin/ikon-galeri.svg";
import ikonGaleriActive from "../../assets/admin/ikon-galeri-active.svg";
import ikonPengingatIdle from "../../assets/admin/ikon-pengingat.svg";
import ikonPengingatActive from "../../assets/admin/ikon-pengingat-active.svg";
import ikonLogout from "../../assets/admin/ikon-logout.svg";
import { navItems } from "../../data/adminDashboard";

const icons = {
  dashboard: { idle: ikonDashboardIdle, active: ikonDashboardActive },
  pesanan: { idle: ikonPesananIdle, active: ikonPesananActive },
  galeri: { idle: ikonGaleriIdle, active: ikonGaleriActive },
  pengingat: { idle: ikonPengingatIdle, active: ikonPengingatActive },
};

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface";

export default function AdminSidebar({
  activeKey,
  onNavigate,
  onLogout,
  desktopOpen = true,
  onToggleDesktop,
  animateOnLoad = false,
}) {
  return (
    <aside
      id="admin-sidebar"
      className={`admin-sidebar fixed inset-y-0 left-0 z-30 hidden flex-col overflow-y-auto bg-primary transition-[width] duration-300 lg:flex ${
        desktopOpen ? "lg:w-72" : "lg:w-20"
      } ${animateOnLoad ? "admin-sidebar-enter" : ""}`}
    >
      <div className="shrink-0">
        <div
          className={`flex items-center pt-6 pb-6 ${
            desktopOpen ? "justify-between gap-2 px-4" : "flex-col gap-4 px-2"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-[42px] w-[34px] shrink-0">
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  alt=""
                  src={logoObject}
                  className="absolute left-[0.19%] top-[0.15%] h-[99.79%] w-[99.62%] max-w-none"
                />
              </div>
            </div>
            <div className={`min-w-0 flex-1 ${desktopOpen ? "" : "lg:hidden"}`}>
              <p className="font-display text-[26px] leading-[1.2] text-white">
                Creamy Dreamy
              </p>
              <p className="mt-0.5 text-[11px] font-bold leading-[1.45] text-surface">
                ADMIN STUDIO
              </p>
            </div>
          </div>

          {onToggleDesktop && (
            <button
              type="button"
              onClick={onToggleDesktop}
              aria-label={desktopOpen ? "Ciutkan sidebar" : "Perlebar sidebar"}
              aria-expanded={desktopOpen}
              aria-controls="admin-sidebar"
              title={desktopOpen ? "Ciutkan sidebar" : "Perlebar sidebar"}
              className={`flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white/85 transition hover:bg-white/15 hover:text-white ${focusClass}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                {desktopOpen ? (
                  <path
                    d="m15 6-6 6 6 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path
                    d="m9 6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Navigasi admin">
        <ul className={`flex flex-col gap-4 ${desktopOpen ? "px-4" : "px-2"}`}>
          {navItems.map(({ key, label }) => {
            const isActive = key === activeKey;
            const icon = isActive ? icons[key].active : icons[key].idle;

            return (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => onNavigate?.(key)}
                  aria-current={isActive ? "page" : undefined}
                  title={desktopOpen ? undefined : label}
                  className={`flex h-12 w-full cursor-pointer items-center rounded-xl text-sm font-bold transition-colors ${
                    desktopOpen ? "gap-3 px-4 text-left" : "justify-center px-2"
                  } ${focusClass} ${
                    isActive
                      ? "bg-surface text-primary"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  <img alt="" src={icon} className="size-5 shrink-0" />
                  <span
                    className={`whitespace-nowrap ${desktopOpen ? "" : "lg:sr-only"}`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {onLogout && (
        <div
          className={`mt-auto pb-[26px] pt-8 ${desktopOpen ? "px-4" : "px-2"}`}
        >
          <button
            type="button"
            onClick={() => onLogout()}
            aria-label="Keluar dari akun"
            title={desktopOpen ? undefined : "Keluar dari akun"}
            className={`flex h-12 w-full cursor-pointer items-center rounded-xl text-sm font-bold text-white transition hover:bg-white/10 ${
              desktopOpen ? "gap-3 px-4 text-left" : "justify-center px-2"
            } ${focusClass}`}
          >
            <img alt="" src={ikonLogout} className="size-5 shrink-0" />
            <span
              className={`whitespace-nowrap ${desktopOpen ? "" : "lg:sr-only"}`}
            >
              Keluar dari akun
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}