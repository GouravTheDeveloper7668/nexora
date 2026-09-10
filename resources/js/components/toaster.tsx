import { CheckCircle2, Info, XCircle, AlertTriangle, X } from 'lucide-react';
import { createContext, useCallback, useContext, useState } from 'react';

/* ── Types ────────────────────────────────────────────────────── */
type ToastType = 'success' | 'error' | 'warning' | 'info';
interface Toast { id: number; type: ToastType; title: string; message?: string; }
interface ToastContextValue { toast: (opts: Omit<Toast, 'id'>) => void; }

/* ── Context ──────────────────────────────────────────────────── */
const ToastCtx = createContext<ToastContextValue | null>(null);

const icons: Record<ToastType, JSX.Element> = {
    success: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
    error:   <XCircle      className="h-4 w-4 text-rose-500"    />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-500"  />,
    info:    <Info          className="h-4 w-4 text-[#4169FF]"  />,
};

const colors: Record<ToastType, string> = {
    success: 'border-l-emerald-500',
    error:   'border-l-rose-500',
    warning: 'border-l-amber-500',
    info:    'border-l-[#4169FF]',
};

/* ── Provider ─────────────────────────────────────────────────── */
export function ToasterProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const toast = useCallback((opts: Omit<Toast, 'id'>) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { ...opts, id }]);
        setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
    }, []);

    const dismiss = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

    return (
        <ToastCtx.Provider value={{ toast }}>
            {children}
            {/* Toast container */}
            <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 w-80">
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        className={`flex items-start gap-3 rounded-2xl border border-l-4 ${colors[t.type]} border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#13152A] px-4 py-3.5 shadow-2xl animate-in slide-in-from-right-5 fade-in duration-300`}
                    >
                        <div className="mt-0.5 shrink-0">{icons[t.type]}</div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-semibold text-slate-900 dark:text-white leading-tight">{t.title}</p>
                            {t.message && <p className="mt-0.5 text-[12px] text-slate-500 dark:text-white/45 leading-snug">{t.message}</p>}
                        </div>
                        <button onClick={() => dismiss(t.id)} className="shrink-0 text-slate-400 dark:text-white/30 hover:text-slate-600 dark:hover:text-white/60 transition">
                            <X className="h-3.5 w-3.5" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastCtx.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastCtx);
    if (!ctx) throw new Error('useToast must be used inside <ToasterProvider>');
    return ctx;
}
