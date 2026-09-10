import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CheckSquare, Clock, Code2, FileText, Plus, Users, Video } from 'lucide-react';

/* ── Static data ─────────────────────────────────────────────────── */
const stats = [
    { label: 'Total Workspaces',  value: '5',  icon: <Code2        className="h-5 w-5" />, change: '+2 this month',    up: true,  color: '#4169FF' },
    { label: 'Team Members',      value: '24', icon: <Users        className="h-5 w-5" />, change: '+6 new members',   up: true,  color: '#7C3AED' },
    { label: 'Active Tasks',      value: '18', icon: <CheckSquare  className="h-5 w-5" />, change: '−4 from last week',up: false, color: '#F43F5E' },
    { label: 'Upcoming Meetings', value: '3',  icon: <Video        className="h-5 w-5" />, change: 'Today',            up: true,  color: '#10B981' },
];

const meetings = [
    { title: 'Frontend Sync',            time: 'Today, 10:00 AM – 11:00 AM' },
    { title: 'System Design Discussion', time: 'Today, 2:00 PM – 3:00 PM'   },
    { title: 'DSA Study Room',           time: 'Today, 6:00 PM – 7:00 PM'   },
];

const activity = [
    { user: 'Rahul', action: 'joined Engineering Team',        ago: '2 minutes ago',  icon: <Users       className="h-3.5 w-3.5" /> },
    { user: 'Priya', action: 'updated Task "API Integration"', ago: '15 minutes ago', icon: <CheckSquare className="h-3.5 w-3.5" /> },
    { user: 'Aman',  action: 'uploaded a file in Project Docs',ago: '32 minutes ago', icon: <FileText    className="h-3.5 w-3.5" /> },
    { user: 'You',   action: 'started a meeting',              ago: '1 hour ago',     icon: <Video       className="h-3.5 w-3.5" /> },
];

const quickActions = [
    { label: 'New Workspace',   icon: <Plus        className="h-5 w-5" />, href: '/workspaces/create' },
    { label: 'Start Meeting',   icon: <Video       className="h-5 w-5" />, href: '/meetings/new'      },
    { label: 'Create Task',     icon: <CheckSquare className="h-5 w-5" />, href: '/tasks/new'         },
    { label: 'Open Whiteboard', icon: <FileText    className="h-5 w-5" />, href: '/whiteboard'        },
    { label: 'New Document',    icon: <FileText    className="h-5 w-5" />, href: '/files/new'         },
    { label: 'Solve DSA',       icon: <Code2       className="h-5 w-5" />, href: '/dsa-lab'           },
];

const chartData = [20, 35, 28, 55, 47, 65, 48];
const chartDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ── Sparkline ───────────────────────────────────────────────────── */
function SparkChart({ data }: { data: number[] }) {
    const max = Math.max(...data), min = Math.min(...data), w = 460, h = 80, pad = 12;
    const xStep = (w - pad * 2) / (data.length - 1);
    const pts = data.map((v, i) => { const x = pad + i * xStep; const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2); return `${x},${y}`; });
    const polyline = pts.join(' ');
    const areaPoints = `${pad},${h} ${polyline} ${pad + (data.length - 1) * xStep},${h}`;
    return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
            <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#4169FF" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#4169FF" stopOpacity="0"    />
                </linearGradient>
            </defs>
            <polygon points={areaPoints} fill="url(#cg)" />
            <polyline points={polyline} fill="none" stroke="#4169FF" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            {data.map((v, i) => (
                <circle key={i} cx={pad + i * xStep} cy={h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2)} r="3" fill="#4169FF" stroke="transparent" strokeWidth="2" />
            ))}
        </svg>
    );
}

function greeting() { const h = new Date().getHours(); if (h < 12) return 'Good morning'; if (h < 17) return 'Good afternoon'; return 'Good evening'; }

/* ── Shared card class ─────────────────────────────────────────── */
const card = 'rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-5';

/* ── Dashboard ───────────────────────────────────────────────────── */
export default function Dashboard() {
    const { auth } = usePage<SharedData>().props;
    const firstName = auth.user.name.split(' ')[0];

    return (
        <AppLayout>
            <Head title="Dashboard" />
            <div className="min-h-full px-4 py-6 lg:px-8">

                {/* Welcome */}
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{greeting()}, {firstName}! 👋</h1>
                        <p className="mt-1 text-sm text-slate-500 dark:text-white/45">Here's what's happening with your workspaces today.</p>
                    </div>
                    <div className="hidden sm:flex flex-col items-end text-right">
                        <span className="text-[13px] font-semibold text-slate-600 dark:text-white/65">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-400 dark:text-white/35">Have a productive day!</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.label} className={`${card} group relative overflow-hidden transition hover:border-slate-300 dark:hover:border-white/[0.12]`}>
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${s.color}18`, color: s.color }}>{s.icon}</div>
                            <div className="text-[28px] font-bold tracking-tight text-slate-900 dark:text-white">{s.value}</div>
                            <div className="mt-0.5 text-[12px] font-medium text-slate-500 dark:text-white/45">{s.label}</div>
                            <div className={`mt-3 flex items-center gap-1 text-[11px] font-medium ${s.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>
                                {s.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                                {s.change}
                            </div>
                            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-[0.06] dark:opacity-[0.08] blur-2xl transition group-hover:opacity-[0.14]" style={{ background: s.color }} />
                        </div>
                    ))}
                </div>

                {/* Hero + Quick Actions */}
                <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_340px]">

                    {/* Hero banner */}
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#111428] dark:via-[#111428] dark:to-[#0C0E1A] p-8">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#4169FF]/10 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-8 right-32 h-40 w-40 rounded-full bg-[#7C3AED]/10 blur-3xl" />
                        <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.8) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
                        <div className="relative z-10 max-w-md">
                            <div className="mb-3 text-[10px] font-semibold tracking-[0.14em] text-slate-400 dark:text-white/40">BUILD · COLLABORATE · LEARN</div>
                            <h2 className="text-[30px] font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white lg:text-[36px]">
                                Real-Time Engineering,
                                <span className="block bg-gradient-to-r from-[#4772FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">Without Limits.</span>
                            </h2>
                            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500 dark:text-white/50">Chat, meet, code, brainstorm and grow — all in one place.</p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a href="/workspaces" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_20px_rgba(65,105,255,0.3)] transition hover:opacity-90">
                                    Explore Features <ArrowRight className="h-4 w-4" />
                                </a>
                                <button className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-white/[0.05] px-5 py-2.5 text-[13px] font-semibold text-slate-700 dark:text-white/75 transition hover:bg-slate-50 dark:hover:bg-white/[0.08]">Watch Demo ▶</button>
                            </div>
                        </div>
                        <div className="absolute bottom-6 right-6 hidden lg:flex gap-4">
                            {[{ icon: <Video className="h-6 w-6" />, color: '#4169FF' }, { icon: <Code2 className="h-6 w-6" />, color: '#7C3AED' }, { icon: <FileText className="h-6 w-6" />, color: '#10B981' }].map((item, i) => (
                                <div key={i} className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 dark:border-white/[0.1]" style={{ background: `${item.color}18`, color: item.color }}>{item.icon}</div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className={card}>
                        <h3 className="mb-4 text-[13px] font-semibold text-slate-700 dark:text-white/80">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-2.5">
                            {quickActions.map((a) => (
                                <a key={a.label} href={a.href} className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.07] bg-slate-50 dark:bg-white/[0.03] py-4 text-center transition hover:border-[#4169FF]/40 hover:bg-[#4169FF]/[0.05] dark:hover:bg-[#4169FF]/[0.07]">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] text-slate-400 dark:text-white/50 transition group-hover:bg-[#4169FF]/15 group-hover:text-[#4169FF] dark:group-hover:text-[#6B8AFF]">{a.icon}</span>
                                    <span className="text-[11px] font-medium text-slate-500 dark:text-white/50 group-hover:text-slate-800 dark:group-hover:text-white/80">{a.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Chart + Right column */}
                <div className="grid gap-4 lg:grid-cols-[1fr_320px]">

                    {/* Activity Chart */}
                    <div className={card}>
                        <div className="mb-2 flex items-center justify-between">
                            <div>
                                <h3 className="text-[13px] font-semibold text-slate-700 dark:text-white/80">Project Activity</h3>
                                <p className="text-[11px] text-slate-400 dark:text-white/35">Your team's activity over the last 7 days</p>
                            </div>
                            <button className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-slate-500 dark:text-white/50 transition hover:bg-slate-100 dark:hover:bg-white/[0.07]">Last 7 days ▾</button>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <div className="flex flex-col justify-between pb-6 text-right text-[9px] text-slate-400 dark:text-white/25">{[60, 40, 20, 0].map((v) => <span key={v}>{v}</span>)}</div>
                            <div className="flex-1">
                                <SparkChart data={chartData} />
                                <div className="mt-1 flex justify-between px-3">{chartDays.map((d) => <span key={d} className="text-[10px] text-slate-400 dark:text-white/30">{d}</span>)}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="flex flex-col gap-4">

                        {/* Upcoming Meetings */}
                        <div className={`${card} flex-1`}>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-[13px] font-semibold text-slate-700 dark:text-white/80">Upcoming Meetings</h3>
                                <a href="/meetings" className="text-[11px] font-medium text-[#4169FF] dark:text-[#6B8AFF] hover:opacity-75 transition">View all →</a>
                            </div>
                            <div className="space-y-3">
                                {meetings.map((m) => (
                                    <div key={m.title} className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.03] p-3">
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4169FF]/10 text-[#4169FF] dark:text-[#6B8AFF]"><Video className="h-4 w-4" /></div>
                                        <div className="min-w-0 flex-1">
                                            <div className="truncate text-[12px] font-semibold text-slate-800 dark:text-white/85">{m.title}</div>
                                            <div className="text-[10px] text-slate-400 dark:text-white/35">{m.time}</div>
                                        </div>
                                        <button className="flex shrink-0 items-center gap-1 rounded-lg bg-[#4169FF]/10 dark:bg-[#4169FF]/20 px-2.5 py-1 text-[10px] font-semibold text-[#4169FF] dark:text-[#6B8AFF] transition hover:bg-[#4169FF]/20 dark:hover:bg-[#4169FF]/30">
                                            <Video className="h-3 w-3" /> Join
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className={`${card} flex-1`}>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-[13px] font-semibold text-slate-700 dark:text-white/80">Recent Activity</h3>
                                <a href="/notifications" className="text-[11px] font-medium text-[#4169FF] dark:text-[#6B8AFF] hover:opacity-75 transition">View all →</a>
                            </div>
                            <div className="space-y-3">
                                {activity.map((a, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4169FF] to-[#7C3AED] text-[10px] font-bold text-white">{a.user[0]}</div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[12px] text-slate-600 dark:text-white/70">
                                                <span className="font-semibold text-slate-800 dark:text-white/90">{a.user}</span> {a.action}
                                            </p>
                                            <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400 dark:text-white/30"><Clock className="h-3 w-3" />{a.ago}</div>
                                        </div>
                                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-400 dark:text-white/30">{a.icon}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
