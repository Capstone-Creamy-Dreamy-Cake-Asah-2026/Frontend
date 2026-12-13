import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const menu = [
  ["Galeri Karya", "/galeri"],
  ["Custom Order", "/pesan"],
  ["Cara Pesan", "/#cara-pesan"],
  ["FAQ", "/#faq"],
  ["Lacak Pesanan", "/lacak"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sectionActive, setSectionActive] = useState("");
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });
  const linkRefs = useRef({});
  const { pathname, hash } = useLocation();
  const routeActive = pathname.startsWith("/galeri")
    ? "galeri"
    : pathname.startsWith("/pesan")
      ? "pesan"
      : pathname.startsWith("/lacak")
        ? "lacak"
        : hash === "#faq"
          ? "faq"
          : hash === "#cara-pesan"
            ? "cara-pesan"
            : hash === "#harga"
              ? "pesan"
              : hash === "#galeri"
                ? "galeri"
                : "";
  const active = pathname === "/" ? sectionActive : routeActive;
  const close = () => setOpen(false);

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const sectionMap = [
      ["galeri", "galeri"],
      ["harga", "pesan"],
      ["cara-pesan", "cara-pesan"],
      ["faq", "faq"],
    ];

    const updateActive = () => {
      let current = "";
      for (const [id, menuKey] of sectionMap) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 180)
          current = menuKey;
      }
      setSectionActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  useLayoutEffect(() => {
    const activeLink = linkRefs.current[active];
    if (!activeLink) {
      setIndicator((current) => ({ ...current, visible: false }));
      return undefined;
    }

    const updateIndicator = () => {
      setIndicator({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();

    // ukur ulang setiap ukuran menu berubah (font termuat, breakpoint, dll.)
    const observer = new ResizeObserver(updateIndicator);
    Object.values(linkRefs.current).forEach(
      (link) => link && observer.observe(link),
    );

    return () => observer.disconnect();
  }, [active]);

  const handleLogoClick = (event) => {
    close();

    // di halaman lain, atau Ctrl/Cmd/Shift + klik: biarkan Link bekerja biasa
    if (pathname !== "/" || event.ctrlKey || event.metaKey || event.shiftKey)
      return;

    event.preventDefault();
    window.history.replaceState(window.history.state, "", "/"); // hapus #cara-pesan, #faq, dll.
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-3 lg:pt-4">
      <nav className="pointer-events-auto mx-auto flex h-14 max-w-[907px] items-center justify-between rounded-full bg-primary px-4 text-white shadow-[0_4px_16px_rgba(89,64,69,0.18)] lg:h-20 lg:px-8">
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-3 lg:gap-4"
        >
          <img src="/img/logo.webp" alt="" className="h-[39px] w-8" />
          <span className="font-display text-xl lg:text-2xl">
            Creamy Dreamy Cake
          </span>
        </Link>
        <ul className="relative hidden items-center gap-2 font-semibold lg:flex xl:gap-3">
          <span
            aria-hidden="true"
            className={`nav-active-indicator ${indicator.visible ? "nav-active-indicator-visible" : ""}`}
            style={{
              width: indicator.width,
              transform: `translate(${indicator.left}px, -50%)`,
            }}
          />
          {menu.map(([label, to]) => {
            const key = to.includes("galeri")
              ? "galeri"
              : to.includes("pesan")
                ? to === "/pesan"
                  ? "pesan"
                  : "cara-pesan"
                : to.includes("faq")
                  ? "faq"
                  : "lacak";
            return (
              <li key={to}>
                <Link
                  ref={(element) => {
                    linkRefs.current[key] = element;
                  }}
                  to={to}
                  className={`relative z-10 block rounded-full px-3 py-2.5 transition-colors xl:px-4 ${active === key ? "text-white" : "hover:text-surface"}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="cursor-pointer p-1 lg:hidden"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="mobile-menu-enter pointer-events-auto absolute inset-x-5 top-[calc(100%+0.75rem)] max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-primary/15 bg-accent p-4 shadow-[0_12px_32px_rgba(89,64,69,0.2)] lg:hidden">
          <ul className="mx-auto flex max-w-md flex-col gap-3">
            {menu.map(([label, to]) => {
              const key = to.includes("galeri")
                ? "galeri"
                : to.includes("pesan")
                  ? to === "/pesan"
                    ? "pesan"
                    : "cara-pesan"
                  : to.includes("faq")
                    ? "faq"
                    : "lacak";
              return (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={close}
                    className={`w-full py-4 ${active === key ? "btn-primary" : "btn-secondary"}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
