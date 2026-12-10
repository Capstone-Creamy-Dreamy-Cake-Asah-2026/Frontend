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
                animateOnLoad={animateSidebar}
            />

            <button
                type="button"
                onClick={() => setDesktopSidebar(!desktopOpen)}
                aria-label={desktopOpen ? 'Ciutkan sidebar' : 'Perlebar sidebar'}
                aria-expanded={desktopOpen}
                aria-controls="admin-sidebar"
                title={desktopOpen ? 'Ciutkan sidebar' : 'Perlebar sidebar'}
                className={`admin-sidebar-toggle fixed top-6 z-40 hidden size-11 cursor-pointer items-center justify-center rounded-l-md rounded-r-full bg-primary text-white shadow-sm transition-[background-color,filter,transform] duration-300 hover:bg-primary-hover focus-visible:brightness-110 lg:flex ${
                    desktopOpen ? 'lg:left-72' : 'lg:left-20'
                }`}
            >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                    {desktopOpen ? (
                        <path d="m14.5 5-7 7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                        <path d="m9.5 5 7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                </svg>
            </button>

            <div className={`admin-layout-content flex min-h-screen min-w-0 flex-col ${desktopOpen ? 'lg:pl-72' : 'lg:pl-20'}`}>
                <MobileAdminHeader
                    isMenuOpen={activeKey === 'menu'}
                    onMenuClick={() => onNavigate?.('menu')}
                />
                <div className="hidden h-20 shrink-0 items-center bg-accent px-6 lg:flex lg:px-10">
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