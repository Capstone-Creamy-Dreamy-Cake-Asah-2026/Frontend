import { useState } from 'react';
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
    onLogout,
    animateSidebar = false,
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
                onLogout={onLogout}
                desktopOpen={desktopOpen}
                onToggleDesktop={() => setDesktopSidebar(!desktopOpen)}
                animateOnLoad={animateSidebar}
            />

            <div className={`admin-layout-content flex min-h-screen min-w-0 flex-col transition-[padding] duration-300 ${desktopOpen ? 'lg:pl-72' : 'lg:pl-20'}`}>
                <MobileAdminHeader
                    isMenuOpen={activeKey === 'menu'}
                    onMenuClick={() => onNavigate?.('menu')}
                />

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