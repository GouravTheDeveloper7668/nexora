import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

/* ── Spinner ────────────────────────────────────────────────── */
export function Spinner({ className }: { className?: string }) {
    return <Loader2 className={cn('h-4 w-4 animate-spin', className)} />;
}

/* ── Button Loader ─────────────────────────────────────────── */
interface BtnLoaderProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

const variantCls = {
    primary:   'bg-gradient-to-r from-[#4169FF] to-[#7C3AED] text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] hover:opacity-90',
    secondary: 'border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-slate-700 dark:text-white/85 hover:bg-slate-50 dark:hover:bg-white/[0.08]',
    danger:    'bg-rose-500 text-white hover:bg-rose-600',
    ghost:     'text-slate-600 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/[0.06]',
};

const sizeCls = {
    sm: 'h-8  px-3   text-[12px] gap-1.5 rounded-lg',
    md: 'h-10 px-4   text-[13px] gap-2   rounded-xl',
    lg: 'h-12 px-5   text-[14px] gap-2.5 rounded-xl',
};

export function LoadingButton({ loading = false, variant = 'primary', size = 'md', children, className, disabled, ...props }: BtnLoaderProps) {
    return (
        <button
            {...props}
            disabled={loading || disabled}
            className={cn(
                'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#4169FF]/30 disabled:opacity-60 disabled:cursor-not-allowed',
                variantCls[variant],
                sizeCls[size],
                className,
            )}
        >
            {loading && <Spinner className="shrink-0" />}
            {children}
        </button>
    );
}

/* ── Search Skeleton ───────────────────────────────────────── */
export function SearchSkeleton() {
    return (
        <div className="space-y-2 py-2 px-1">
            {[80, 60, 72, 50].map((w, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl px-2 py-2">
                    <div className="h-8 w-8 shrink-0 animate-pulse rounded-lg bg-slate-200 dark:bg-white/[0.08]" />
                    <div className="flex flex-col gap-1.5">
                        <div className={`h-2.5 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]`} style={{ width: `${w}%`, maxWidth: 200 }} />
                        <div className="h-2 w-20 animate-pulse rounded-full bg-slate-100 dark:bg-white/[0.05]" />
                    </div>
                </div>
            ))}
        </div>
    );
}

/* ── Dashboard Skeleton ────────────────────────────────────── */
export function DashboardSkeleton() {
    return (
        <div className="min-h-full animate-pulse px-4 py-6 lg:px-8">
            {/* Header row */}
            <div className="mb-6 flex items-center justify-between">
                <div className="space-y-2">
                    <div className="h-7 w-56 rounded-xl bg-slate-200 dark:bg-white/[0.08]" />
                    <div className="h-4 w-80 rounded-lg bg-slate-100 dark:bg-white/[0.05]" />
                </div>
                <div className="hidden sm:block h-10 w-40 rounded-xl bg-slate-100 dark:bg-white/[0.05]" />
            </div>

            {/* Stats row */}
            <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5">
                        <div className="mb-4 h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/[0.07]" />
                        <div className="h-8 w-16 rounded-lg bg-slate-200 dark:bg-white/[0.1]" />
                        <div className="mt-1 h-3 w-28 rounded bg-slate-100 dark:bg-white/[0.05]" />
                        <div className="mt-3 h-3 w-20 rounded bg-slate-100 dark:bg-white/[0.05]" />
                    </div>
                ))}
            </div>

            {/* Hero + actions */}
            <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_340px]">
                <div className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-8 h-52" />
                <div className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5">
                    <div className="mb-4 h-4 w-28 rounded bg-slate-200 dark:bg-white/[0.08]" />
                    <div className="grid grid-cols-2 gap-2.5">
                        {[...Array(6)].map((_, i) => <div key={i} className="h-20 rounded-xl bg-slate-100 dark:bg-white/[0.05]" />)}
                    </div>
                </div>
            </div>

            {/* Chart + right */}
            <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
                <div className="rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5 h-52" />
                <div className="flex flex-col gap-4">
                    <div className="flex-1 rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5 h-44" />
                    <div className="flex-1 rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5 h-44" />
                </div>
            </div>
        </div>
    );
}
