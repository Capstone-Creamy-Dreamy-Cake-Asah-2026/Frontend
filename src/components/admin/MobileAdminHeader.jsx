import iconMenu from "../../assets/admin/icon-menu.svg";
import logoObject from "../../assets/admin/logo-object.png";

// Header khusus layar < lg; di desktop digantikan sidebar.
export default function MobileAdminHeader({ onMenuClick, isMenuOpen = false }) {
  return (
    <header className="sticky top-0 z-40 flex items-center gap-2.5 bg-primary px-5 py-3 lg:hidden">
      <div className="relative h-[42px] w-[34px] shrink-0">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            src={logoObject}
            className="absolute left-[0.19%] top-[0.15%] h-[99.79%] w-[99.62%] max-w-none"
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden whitespace-nowrap leading-[normal]">
        <p className="font-display text-[22px] text-white">Creamy Dreamy</p>
        <p className="text-xs font-semibold text-surface">ADMIN STUDIO</p>
      </div>
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Buka menu"
        aria-expanded={isMenuOpen}
        aria-controls="admin-sidebar"
        className="size-6 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
      >
        <img alt="" src={iconMenu} className="size-full" />
      </button>
    </header>
  );
}
