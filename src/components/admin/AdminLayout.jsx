import { useState } from 'react';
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
    showFooter = true,
    showAccountFooter = false,
    onLogout,
    children,
}) {
    const [desktopOpen, setDesktopOpen] = useState(readInitialDesktopOpen);

    const setDesktopSidebar = (next) => {
        setDesktopOpen(next);
        try {
            sessionStorage.setItem('adminSidebarOpen', String(next));
        } catch {
            // Abaikan error storage bila mode privat memblokir sessionStorage.
        }
    };

    return (
        <div className="min-h-screen overflow-x-clip bg-surface font-body text-primary">
            <AdminSidebar
                activeKey={activeKey}
                onNavigate={onNavigate}
                showAccountFooter={showAccountFooter}
                onLogout={onLogout}
                desktopOpen={desktopOpen}
                onClose={() => setDesktopSidebar(false)}
            />

            <div className={`flex min-h-screen min-w-0 flex-col ${desktopOpen ? 'lg:pl-60' : 'lg:pl-0'}`}>
                <MobileAdminHeader
                    isMenuOpen={activeKey === 'menu'}
                    onMenuClick={() => onNavigate?.('menu')}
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

                {showFooter && (
                    <footer className="px-5 pb-8 pt-4 lg:px-10 lg:pb-10 lg:pt-9">
                        <p className="text-xs lg:pl-[19px] lg:leading-[1.45]">{footerText}</p>
                    </footer>
                )}
            </div>
        </div>
    );
}