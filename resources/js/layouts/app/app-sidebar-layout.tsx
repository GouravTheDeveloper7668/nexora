import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { type BreadcrumbItem } from '@/types';
import { useState } from 'react';

export default function AppSidebarLayout({ children }: { children: React.ReactNode; breadcrumbs?: BreadcrumbItem[] }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#0C0E1A]">
            <AppSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
            <div className="flex flex-1 flex-col overflow-hidden">
                <AppHeader onMobileMenuToggle={() => setMobileOpen((v) => !v)} />
                <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#0C0E1A]">
                    {children}
                </main>
            </div>
        </div>
    );
}
