import AdminSidebar from '../../pages/admin/AdminSidebar';

const DEFAULT_FOOTER = 'Creamy Dreamy Cake\u00A0\u00A0•\u00A0\u00A0Admin workspace';

export default function AdminLayout({
    activeKey,
    onNavigate,
    footerText = DEFAULT_FOOTER,
    showAccountFooter = false,
    onLogout,
    children,
}) {
    return (
        <div className="min-h-screen bg-surface font-body text-primary">
            <AdminSidebar
                activeKey={activeKey}
                onNavigate={onNavigate}
                showAccountFooter={showAccountFooter}
                onLogout={onLogout}
            />

            <div className="flex min-h-screen flex-col lg:pl-60">
                <div className="h-20 shrink-0 bg-accent" aria-hidden="true" />

                <main className="flex-1 px-4 pt-8 sm:px-10">{children}</main>

                <footer className="px-4 pb-10 pt-9 sm:px-10">
                    <p className="text-xs leading-[1.45] sm:pl-[19px]">
                        {footerText}
                    </p>
                </footer>
            </div>
        </div>
    );
}