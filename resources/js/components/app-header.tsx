import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Bell, ChevronDown, Command, Menu, Plus, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface AppHeaderProps {
    onMobileMenuToggle?: () => void;
}

export function AppHeader({ onMobileMenuToggle }: AppHeaderProps) {
    const page = usePage<SharedData>();
    const { auth } = page.props;
    const getInitials = useInitials();

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setSearchOpen(true); setTimeout(() => searchRef.current?.focus(), 50); }
            if (e.key === 'Escape') setSearchOpen(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <header className="relative z-30 flex h-[60px] shrink-0 items-center gap-3 border-b border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#10121B] px-4 lg:px-5">
            {/* Dark mode: top glow strip */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px hidden dark:block bg-gradient-to-r from-transparent via-[#4169FF]/40 to-transparent" />

            {/* ── Mobile hamburger ────────────────────────────── */}
            <button
                onClick={onMobileMenuToggle}
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] text-slate-500 dark:text-white/50 transition hover:bg-slate-100 dark:hover:bg-white/[0.07] shrink-0"
                aria-label="Toggle menu"
            >
                <Menu className="h-4 w-4" />
            </button>

            {/* ── Search ──────────────────────────────────────── */}
            <div className="hidden sm:block relative flex-1 max-w-[360px]">
                <div
                    onClick={() => {
                        setSearchOpen(true);
                        setTimeout(() => searchRef.current?.focus(), 50);
                    }}
                    className={`flex h-9 cursor-text items-center gap-2.5 rounded-xl border px-3.5 transition-all duration-200 ${searchOpen
                            ? 'border-[#4169FF]/50 bg-[#4169FF]/[0.05] ring-2 ring-[#4169FF]/10'
                            : 'border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] hover:border-slate-300 dark:hover:border-white/[0.14] hover:bg-slate-100 dark:hover:bg-white/[0.07]'
                        }`}
                >
                    <Search className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-white/35" />

                    <input
                        ref={searchRef}
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onFocus={() => setSearchOpen(true)}
                        onBlur={() => {
                            setSearchOpen(false);
                            setSearchValue('');
                        }}
                        placeholder="Search anything..."
                        className="flex-1 bg-transparent text-[13px] text-slate-700 dark:text-white/80 placeholder:text-slate-400 dark:placeholder:text-white/30 outline-none"
                    />

                    <div className="hidden sm:flex items-center gap-0.5">
                        <kbd className="flex h-5 items-center rounded border border-slate-300 dark:border-white/[0.1] bg-slate-100 dark:bg-white/[0.06] px-1 text-[9px] font-medium text-slate-400 dark:text-white/35">
                            <Command className="h-2.5 w-2.5" />
                        </kbd>

                        <kbd className="flex h-5 items-center rounded border border-slate-300 dark:border-white/[0.1] bg-slate-100 dark:bg-white/[0.06] px-1.5 text-[9px] font-medium text-slate-400 dark:text-white/35">
                            K
                        </kbd>
                    </div>
                </div>
            </div>

            {/* ── Right side ──────────────────────────────────── */}
            <div className="ml-auto flex items-center gap-2 lg:gap-3">

                {/* Notifications */}
                <button className="group relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] text-slate-500 dark:text-white/50 transition hover:border-[#4169FF]/40 hover:bg-[#4169FF]/5 hover:text-[#4169FF] dark:hover:text-white/90" aria-label="Notifications">
                    <Bell className="h-4 w-4" />
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#4169FF] px-1 text-[9px] font-bold text-white">3</span>
                </button>

                {/* Profile dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="group flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] px-2 py-1.5 transition hover:border-[#4169FF]/30 hover:bg-slate-100 dark:hover:bg-white/[0.07]" aria-label="Profile menu">
                            <Avatar className="h-7 w-7 overflow-hidden rounded-full">
                                <AvatarImage src={auth.user.avatar} alt={auth.user.name} />
                                <AvatarFallback className="rounded-full bg-gradient-to-br from-[#4169FF] to-[#7C3AED] text-[11px] font-bold text-white">
                                    {getInitials(auth.user.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden md:flex flex-col items-start">
                                <span className="text-[12px] font-semibold text-slate-700 dark:text-white/85 leading-tight">{auth.user.name}</span>
                                <span className="text-[10px] text-slate-400 dark:text-white/40 leading-tight">Developer</span>
                            </div>
                            <ChevronDown className="hidden md:block h-3.5 w-3.5 text-slate-400 dark:text-white/30 group-hover:text-slate-600 dark:group-hover:text-white/60 transition" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#13152A] p-1 shadow-2xl" align="end" sideOffset={8}>
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Create workspace button */}
                <Link href="/workspaces/create" className="hidden sm:flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] transition hover:opacity-90 hover:shadow-[0_6px_20px_rgba(65,105,255,0.4)]">
                    <Plus className="h-3.5 w-3.5" />
                    Create Workspace
                </Link>
            </div>
        </header>
    );
}
