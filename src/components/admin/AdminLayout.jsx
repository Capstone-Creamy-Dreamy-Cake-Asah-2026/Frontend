import { useEffect, useState } from 'react';
import iconMenu from '../../assets/admin/icon-menu.svg';
import AdminSidebar from '../../pages/admin/AdminSidebar';
import MobileAdminHeader from './MobileAdminHeader';

const DEFAULT_FOOTER = 'Creamy Dreamy Cake\u00A0\u00A0•\u00A0\u00A0Admin workspace';

function readInitialDesktopOpen() {
    try {
        return sessionStorage.getItem('adminSidebarOpen') !== 'false';
    } catch {
        return true;
    }
}

export default function AdminLayout({
    activeKey,
    onNavigate,
    footerText = DEFAULT_FOOTER,
    showAccountFooter = false,
    onLogout,
    children,
}) {
    const [desktopOpen, setDesktopOpen] = useState(readInitialDesktopOpen);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!mobileOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMobileOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    const setDesktopSidebar = (next) => {
        setDesktopOpen(next);
        try {
            sessionStorage.setItem('adminSidebarOpen', String(next));
        } catch {
            // Abaikan error storage bila mode privat memblokir sessionStorage.
        }
    };

    const handleCloseSidebar = () => {
        if (window.matchMedia('(min-width: 64rem)').matches) {
            setDesktopSidebar(false);
        } else {
            setMobileOpen(false);
        }
    };

    const handleNavigate = (key) => {
        setMobileOpen(false);
        onNavigate?.(key);
    };

    return (
        <div className="min-h-screen overflow-x-clip bg-surface font-body text-primary">
            <AdminSidebar
                activeKey={activeKey}
                onNavigate={handleNavigate}
                showAccountFooter={showAccountFooter}
                onLogout={onLogout}
                desktopOpen={desktopOpen}
                mobileOpen={mobileOpen}
                onClose={handleCloseSidebar}
            />

            {mobileOpen && (
                <div
                    aria-hidden="true"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
                />
            )}

            <div className={`flex min-h-screen min-w-0 flex-col ${desktopOpen ? 'lg:pl-60' : 'lg:pl-0'}`}>
                <MobileAdminHeader
                    isMenuOpen={mobileOpen}
                    onMenuClick={() => setMobileOpen((open) => !open)}
                />
                <div className="hidden h-20 shrink-0 items-center bg-accent px-6 lg:flex lg:px-10">
                    {!desktopOpen && (
                        <button
                            type="button"
                            onClick={() => setDesktopSidebar(true)}
                            aria-label="Tampilkan sidebar"
                            aria-expanded={desktopOpen}
                            aria-controls="admin-sidebar"
                            title="Tampilkan sidebar"
                            className="flex size-10 cursor-pointer items-center justify-center rounded-xl bg-primary text-white shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
                        >
                            <img alt="" src={iconMenu} className="size-6" />
                        </button>
                    )}
                </div>

                <main className="min-w-0 flex-1 px-5 pt-5 lg:px-10 lg:pt-8">{children}</main>

                <footer className="px-5 pb-8 pt-4 lg:px-10 lg:pb-10 lg:pt-9">
                    <p className="text-xs lg:leading-[1.45] lg:pl-[19px]">{footerText}</p>
                </footer>
            </div>
        </div>
    );
}
