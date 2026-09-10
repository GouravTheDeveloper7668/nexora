import { UserMenuContent } from '@/components/user-menu-content';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    Bell, Calendar, CheckSquare, ChevronDown, ChevronLeft, ChevronRight,
    Code2, FlaskConical, FolderOpen, HelpCircle, LayoutDashboard,
    MessageSquare, Palette, PenTool, Settings, Users, Video, X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface SidebarNavItem { title: string; url: string; icon: React.ReactNode; badge?: number; }

const mainNavItems: SidebarNavItem[] = [
    { title: 'Dashboard',     url: '/dashboard',    icon: <LayoutDashboard className="h-[18px] w-[18px]" /> },
    { title: 'Workspaces',    url: '/workspaces',   icon: <Users           className="h-[18px] w-[18px]" /> },
    { title: 'Chat',          url: '/chat',         icon: <MessageSquare   className="h-[18px] w-[18px]" />, badge: 3 },
    { title: 'Meetings',      url: '/meetings',     icon: <Video           className="h-[18px] w-[18px]" /> },
    { title: 'Whiteboard',    url: '/whiteboard',   icon: <PenTool         className="h-[18px] w-[18px]" /> },
    { title: 'Code Editor',   url: '/code-editor',  icon: <Code2           className="h-[18px] w-[18px]" /> },
    { title: 'DSA Lab',       url: '/dsa-lab',      icon: <FlaskConical    className="h-[18px] w-[18px]" /> },
    { title: 'Tasks',         url: '/tasks',        icon: <CheckSquare     className="h-[18px] w-[18px]" /> },
    { title: 'Files',         url: '/files',        icon: <FolderOpen      className="h-[18px] w-[18px]" /> },
    { title: 'Calendar',      url: '/calendar',     icon: <Calendar        className="h-[18px] w-[18px]" /> },
    { title: 'Notifications', url: '/notifications',icon: <Bell            className="h-[18px] w-[18px]" />, badge: 5 },
    { title: 'UI/UX Lab',     url: '/ui-lab',       icon: <Palette         className="h-[18px] w-[18px]" /> },
];

const bottomNavItems: SidebarNavItem[] = [
    { title: 'Settings',      url: '/settings', icon: <Settings   className="h-[18px] w-[18px]" /> },
    { title: 'Help & Support', url: '/help',    icon: <HelpCircle className="h-[18px] w-[18px]" /> },
];

/* ────────────────────────────────────────────────────────────────── */
/*  Props: mobileOpen + onMobileClose injected by layout             */
/* ────────────────────────────────────────────────────────────────── */
interface AppSidebarProps {
    mobileOpen?: boolean;
    onMobileClose?: () => void;
}

export function AppSidebar({ mobileOpen = false, onMobileClose }: AppSidebarProps) {
    const page     = usePage<SharedData>();
    const { auth } = page.props;
    const isMobile = useIsMobile();
    // Desktop: collapsed by default per user request
    const [collapsed, setCollapsed] = useState(true);

    // Close mobile sidebar on navigation
    useEffect(() => {
        if (mobileOpen && onMobileClose) onMobileClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page.url]);

    const initials = auth.user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    const isActive = (url: string) => page.url === url || page.url.startsWith(url + '/');

    /* ── Shared helpers ─────────────────────────────────── */
    const base    = 'group relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition-all duration-150';
    const active  = 'bg-[#4169FF]/10 dark:bg-[#4169FF]/20 text-[#4169FF] dark:text-white';
    const inactive = 'text-slate-500 dark:text-white/50 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-800 dark:hover:text-white/85';
    const icoActive   = 'text-[#4169FF] dark:text-[#6B8AFF]';
    const icoInactive = 'text-slate-400 dark:text-white/40 group-hover:text-slate-600 dark:group-hover:text-white/65';

    /* ── Sidebar inner ──────────────────────────────────── */
    const sidebarInner = (isDrawer = false) => (
        <div className="relative flex h-full flex-col overflow-hidden">
            {/* Logo */}
            <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-slate-200 dark:border-white/[0.06] px-4">
                {(!isDrawer && collapsed) ? (
                    <Link href="/dashboard" className="mx-auto">
                        <img src="/assets/img/favicon.png" alt="N" className="h-7 w-7 object-contain" />
                    </Link>
                ) : (
                    <>
                        <Link href="/dashboard" className="flex items-center gap-2">
                            <img src="/assets/img/logo-2.png" alt="NEXORA" className="block dark:hidden h-20 w-auto object-contain" />
                            <img src="/assets/img/logo.png"   alt="NEXORA" className="hidden dark:block h-20 w-auto object-contain" />
                        </Link>
                        {isDrawer ? (
                            <button onClick={onMobileClose} className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 dark:text-white/40 transition hover:bg-slate-100 dark:hover:bg-white/[0.07]" aria-label="Close sidebar">
                                <X className="h-4 w-4" />
                            </button>
                        ) : (
                            <button onClick={() => setCollapsed(true)} className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 dark:text-white/40 transition hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-700 dark:hover:text-white/80" aria-label="Collapse sidebar">
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                        )}
                    </>
                )}
            </div>

            {/* Main nav */}
            <nav className="flex-1 overflow-y-auto py-4 px-2" style={{ scrollbarWidth: 'none' }}>
                <ul className="space-y-0.5">
                    {mainNavItems.map((item) => {
                        const isAct = isActive(item.url);
                        const showExpanded = isDrawer || !collapsed;
                        return (
                            <li key={item.title}>
                                <Link href={item.url} title={!showExpanded ? item.title : undefined} className={`${base} ${isAct ? active : inactive}`}>
                                    {isAct && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#4169FF]" />}
                                    <span className={`shrink-0 transition-colors ${isAct ? icoActive : icoInactive}`}>{item.icon}</span>
                                    {showExpanded && <span className="flex-1 truncate">{item.title}</span>}
                                    {showExpanded && item.badge && (
                                        <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#4169FF] px-1.5 text-[10px] font-semibold text-white">{item.badge}</span>
                                    )}
                                    {!showExpanded && (
                                        <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1A1D2E] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-white shadow-xl opacity-0 transition-opacity group-hover:opacity-100">
                                            {item.title}{item.badge ? ` (${item.badge})` : ''}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Bottom nav */}
            <div className="border-t border-slate-200 dark:border-white/[0.06] px-2 py-3">
                <ul className="mb-3 space-y-0.5">
                    {bottomNavItems.map((item) => {
                        const isAct = isActive(item.url);
                        const showExpanded = isDrawer || !collapsed;
                        return (
                            <li key={item.title}>
                                <Link href={item.url} title={!showExpanded ? item.title : undefined} className={`${base} ${isAct ? active : inactive}`}>
                                    <span className={`shrink-0 transition-colors ${isAct ? icoActive : icoInactive}`}>{item.icon}</span>
                                    {showExpanded && <span className="flex-1 truncate">{item.title}</span>}
                                    {!showExpanded && (
                                        <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1A1D2E] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-white shadow-xl opacity-0 transition-opacity group-hover:opacity-100">
                                            {item.title}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* User card */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className={`group w-full flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 transition hover:bg-slate-100 dark:hover:bg-white/[0.06] ${(isDrawer || !collapsed) ? '' : 'justify-center'}`} aria-label="User menu">
                            <div className="relative shrink-0">
                                {auth.user.avatar ? (
                                    <img src={auth.user.avatar} alt={auth.user.name} className="h-8 w-8 rounded-full object-cover ring-2 ring-[#4169FF]/30" />
                                ) : (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4169FF] to-[#7C3AED] text-[11px] font-bold text-white ring-2 ring-[#4169FF]/30">{initials}</div>
                                )}
                                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#10121B] bg-emerald-400" />
                            </div>
                            {(isDrawer || !collapsed) && (
                                <>
                                    <div className="flex-1 min-w-0 text-left">
                                        <div className="truncate text-[13px] font-semibold text-slate-800 dark:text-white/90 leading-tight">{auth.user.name}</div>
                                        <div className="truncate text-[11px] text-slate-400 dark:text-white/40 leading-tight mt-0.5">Free Plan</div>
                                    </div>
                                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-white/30 group-hover:text-slate-600 dark:group-hover:text-white/60 transition" />
                                </>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13152A] p-1 shadow-2xl" align="end" side={isMobile ? 'top' : 'right'} sideOffset={8}>
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );

    return (
        <>
            {/* ── Desktop sidebar ──────────────────────────────────── */}
            <aside
                style={{ width: collapsed ? '72px' : '240px', minWidth: collapsed ? '72px' : '240px' }}
                className="relative hidden lg:flex flex-col h-screen shrink-0 transition-[width] duration-300"
            >
                <div className="absolute inset-0 bg-white dark:bg-[#10121B] border-r border-slate-200 dark:border-white/[0.06]" />
                <div className="pointer-events-none absolute left-0 top-0 h-64 w-full opacity-0 dark:opacity-100 bg-[radial-gradient(ellipse_at_top_left,rgba(69,91,255,0.10),transparent_60%)]" />
                {sidebarInner(false)}
                {/* Expand button */}
                {collapsed && (
                    <button onClick={() => setCollapsed(false)} className="absolute -right-3.5 top-[72px] z-50 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1C1F33] text-slate-400 dark:text-white/50 shadow-lg transition hover:bg-slate-50 dark:hover:bg-[#252842] hover:text-slate-700 dark:hover:text-white/90" aria-label="Expand sidebar">
                        <ChevronRight className="h-4 w-4" />
                    </button>
                )}
            </aside>

            {/* ── Mobile drawer ────────────────────────────────────── */}
            {mobileOpen && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={onMobileClose} />
                    {/* Drawer */}
                    <aside className="fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col lg:hidden">
                        <div className="absolute inset-0 bg-white dark:bg-[#10121B] border-r border-slate-200 dark:border-white/[0.06]" />
                        <div className="pointer-events-none absolute left-0 top-0 h-64 w-full opacity-0 dark:opacity-100 bg-[radial-gradient(ellipse_at_top_left,rgba(69,91,255,0.10),transparent_60%)]" />
                        {sidebarInner(true)}
                    </aside>
                </>
            )}
        </>
    );
}
