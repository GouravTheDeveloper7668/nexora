import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';

const sidebarNavItems: NavItem[] = [
    { title: 'Profile',    url: '/settings/profile',    icon: null },
    { title: 'Password',   url: '/settings/password',   icon: null },
    { title: 'Appearance', url: '/settings/appearance', icon: null },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const currentPath = window.location.pathname;

    return (
        <div className="min-h-full bg-slate-50 dark:bg-[#0C0E1A]">
            <div className="px-4 py-6 lg:px-8">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Settings</h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-white/45">Manage your profile and account settings</p>
                </div>

                <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                    {/* Settings sidebar nav */}
                    <aside className="w-full lg:w-48 shrink-0">
                        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col pb-2 lg:pb-0">
                            {sidebarNavItems.map((item) => (
                                <Link
                                    key={item.url}
                                    href={item.url}
                                    className={cn(
                                        'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition whitespace-nowrap',
                                        currentPath === item.url
                                            ? 'bg-[#4169FF]/10 dark:bg-[#4169FF]/20 text-[#4169FF] dark:text-white'
                                            : 'text-slate-600 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white/90'
                                    )}
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    <Separator className="lg:hidden my-0" />

                    {/* Content area */}
                    <div className="flex-1 min-w-0">
                        <div className="max-w-2xl rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6 shadow-sm">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
