import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Video, Rocket, Construction } from 'lucide-react';

export default function VideoMeetingsPage() {
    return (
        <AppLayout>
            <Head title="Video Meetings" />
            <div className="flex min-h-full items-center justify-center px-6 py-20">
                <div className="flex flex-col items-center text-center max-w-lg">
                    {/* Glow + Icon */}
                    <div className="relative mb-8">
                        <div className="absolute inset-0 rounded-full blur-3xl opacity-20" style={{ background: '#10B981' }} />
                        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] shadow-xl">
                            <Video className="h-10 w-10" style={{ color: '#10B981' }} />
                        </div>
                        {/* Orbit badge */}
                        <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-white shadow-lg">
                            <Construction className="h-4 w-4" />
                        </div>
                    </div>

                    {/* Badge */}
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-600 dark:text-amber-400 uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400 animate-pulse" />
                        Coming Soon
                    </div>

                    <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Video Meetings
                    </h1>
                    <p className="text-base text-slate-500 dark:text-white/50 leading-relaxed">
                        HD video calls, screen sharing and recording — straight from your browser.
                    </p>

                    {/* Progress bar */}
                    <div className="mt-8 w-full max-w-xs">
                        <div className="mb-2 flex justify-between text-[11px] font-medium text-slate-400 dark:text-white/40">
                            <span>Development progress</span>
                            <span>68%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/[0.07] overflow-hidden">
                            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#4169FF] to-[#7C3AED] animate-pulse" />
                        </div>
                    </div>

                    {/* Notify CTA */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email..."
                            className="h-10 w-64 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] px-4 text-sm text-slate-700 dark:text-white/80 placeholder:text-slate-400 dark:placeholder:text-white/30 outline-none focus:border-[#4169FF]/50 focus:ring-2 focus:ring-[#4169FF]/10 transition"
                        />
                        <button
                            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] transition hover:opacity-90"
                        >
                            <Rocket className="h-3.5 w-3.5" />
                            Notify Me
                        </button>
                    </div>

                    <p className="mt-4 text-[11px] text-slate-400 dark:text-white/30">We'll notify you as soon as it's ready.</p>
                </div>
            </div>
        </AppLayout>
    );
}
