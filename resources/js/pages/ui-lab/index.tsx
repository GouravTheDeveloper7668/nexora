import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { AlertTriangle, ArrowUpDown, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Eye, EyeOff, Info, Loader2, Plus, Search, Settings2, Trash2, Upload, X, XCircle, LayoutGrid, Palette, Table2, FormInput, ToggleLeft } from 'lucide-react';
import { useState, useMemo } from 'react';

type SortDir = 'asc' | 'desc' | null;
interface ColDef<T> { key: keyof T; label: string; sortable?: boolean; }
interface User { id: number; name: string; email: string; role: string; status: 'active' | 'inactive' | 'pending'; joined: string; }

const USERS: User[] = [
    { id:1,  name:'Aarav Sharma',  email:'aarav@nexora.dev',  role:'Admin',     status:'active',   joined:'2024-01-10' },
    { id:2,  name:'Priya Patel',   email:'priya@nexora.dev',  role:'Developer', status:'active',   joined:'2024-02-14' },
    { id:3,  name:'Rahul Verma',   email:'rahul@nexora.dev',  role:'Designer',  status:'inactive', joined:'2024-03-08' },
    { id:4,  name:'Sneha Iyer',    email:'sneha@nexora.dev',  role:'Manager',   status:'active',   joined:'2024-01-22' },
    { id:5,  name:'Karan Mehta',   email:'karan@nexora.dev',  role:'Developer', status:'pending',  joined:'2024-04-01' },
    { id:6,  name:'Anjali Singh',  email:'anjali@nexora.dev', role:'QA',        status:'active',   joined:'2024-02-28' },
    { id:7,  name:'Vikram Gupta',  email:'vikram@nexora.dev', role:'DevOps',    status:'active',   joined:'2024-03-17' },
    { id:8,  name:'Meera Joshi',   email:'meera@nexora.dev',  role:'Designer',  status:'inactive', joined:'2024-01-05' },
    { id:9,  name:'Rohan Das',     email:'rohan@nexora.dev',  role:'Developer', status:'active',   joined:'2024-05-12' },
    { id:10, name:'Neha Kapoor',   email:'neha@nexora.dev',   role:'Manager',   status:'pending',  joined:'2024-06-01' },
    { id:11, name:'Amit Tiwari',   email:'amit@nexora.dev',   role:'Admin',     status:'active',   joined:'2024-02-07' },
    { id:12, name:'Divya Nair',    email:'divya@nexora.dev',  role:'QA',        status:'active',   joined:'2024-04-19' },
];
const ALL_COLS: ColDef<User>[] = [
    { key:'name',   label:'Name',   sortable:true },
    { key:'email',  label:'Email',  sortable:true },
    { key:'role',   label:'Role',   sortable:true },
    { key:'status', label:'Status', sortable:true },
    { key:'joined', label:'Joined', sortable:true },
];
const bc = (s: User['status']) => ({ active:'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400', inactive:'bg-slate-100 dark:bg-white/[0.07] text-slate-500 dark:text-white/50', pending:'bg-amber-100 dark:bg-amber-400/15 text-amber-700 dark:text-amber-400' }[s]);
const card = 'rounded-2xl border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] p-6';

function SL({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4169FF]/10 text-[#4169FF]">{icon}</div>
            <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">{label}</h2>
        </div>
    );
}

function DataTable() {
    const [search, setSearch] = useState('');
    const [sortKey, setSortKey] = useState<keyof User | null>(null);
    const [sortDir, setSortDir] = useState<SortDir>(null);
    const [page, setPage] = useState(1);
    const PER = 5;
    const [hidden, setHidden] = useState<Set<keyof User>>(new Set());
    const [colMenu, setColMenu] = useState(false);
    const [sel, setSel] = useState<Set<number>>(new Set());
    const ts = (k: keyof User) => {
        if (sortKey !== k) { setSortKey(k); setSortDir('asc'); }
        else if (sortDir === 'asc') setSortDir('desc');
        else { setSortKey(null); setSortDir(null); }
    };
    const filtered = useMemo(() => {
        let d = USERS.filter(u =>
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()) ||
            u.role.toLowerCase().includes(search.toLowerCase())
        );
        if (sortKey && sortDir) {
            d = [...d].sort((a, b) =>
                sortDir === 'asc'
                    ? String(a[sortKey]).localeCompare(String(b[sortKey]))
                    : String(b[sortKey]).localeCompare(String(a[sortKey]))
            );
        }
        return d;
    }, [search, sortKey, sortDir]);
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER));
    const paged = filtered.slice((page - 1) * PER, page * PER);
    const visCols = ALL_COLS.filter(c => !hidden.has(c.key));
    const toggleCol = (k: keyof User) => setHidden(p => { const n = new Set(p); n.has(k) ? n.delete(k) : n.add(k); return n; });
    const toggleRow = (id: number) => setSel(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
    const toggleAll = () => setSel(paged.every(r => sel.has(r.id)) ? new Set() : new Set(paged.map(r => r.id)));
    return (
        <div className={card}>
            <SL icon={<Table2 className="h-4 w-4" />} label="Data Table — Search, Sort, Pagination, Column Toggle" />
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[180px] max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-white/30" />
                    <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search users..."
                        className="h-9 w-full rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] pl-9 pr-9 text-[13px] text-slate-700 dark:text-white/80 placeholder:text-slate-400 dark:placeholder:text-white/30 outline-none focus:border-[#4169FF]/50 focus:ring-2 focus:ring-[#4169FF]/10 transition" />
                    {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white/60"><X className="h-3.5 w-3.5" /></button>}
                </div>
                <div className="relative">
                    <button onClick={() => setColMenu(v => !v)} className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] px-3.5 text-[13px] font-medium text-slate-600 dark:text-white/60 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]">
                        <Settings2 className="h-3.5 w-3.5" /> Columns
                    </button>
                    {colMenu && (
                        <div className="absolute right-0 top-11 z-20 min-w-[160px] rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#1A1D2E] p-2 shadow-2xl">
                            {ALL_COLS.map(c => (
                                <button key={String(c.key)} onClick={() => toggleCol(c.key)} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] text-slate-700 dark:text-white/75 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition">
                                    {hidden.has(c.key) ? <EyeOff className="h-3.5 w-3.5 text-slate-400" /> : <Eye className="h-3.5 w-3.5 text-[#4169FF]" />}
                                    {c.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                {sel.size > 0 && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-3.5 py-1.5 text-[13px] font-medium text-rose-600 dark:text-rose-400">
                        <Trash2 className="h-3.5 w-3.5" /> {sel.size} selected
                    </div>
                )}
                <button className="ml-auto flex h-9 items-center gap-2 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-4 text-[13px] font-semibold text-white transition hover:opacity-90">
                    <Plus className="h-3.5 w-3.5" /> Add User
                </button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/[0.07]">
                <table className="w-full text-[13px]">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-white/[0.07] bg-slate-50 dark:bg-white/[0.03]">
                            <th className="w-10 px-4 py-3 text-left">
                                <input type="checkbox" checked={paged.length > 0 && paged.every(r => sel.has(r.id))} onChange={toggleAll} className="h-4 w-4 rounded border-slate-300 dark:border-white/20 cursor-pointer" />
                            </th>
                            {visCols.map(col => (
                                <th key={String(col.key)} className="px-4 py-3 text-left font-semibold text-slate-500 dark:text-white/45">
                                    {col.sortable ? (
                                        <button onClick={() => ts(col.key)} className="flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-white/80 transition">
                                            {col.label}
                                            {sortKey === col.key
                                                ? sortDir === 'asc'
                                                    ? <ChevronUp className="h-3.5 w-3.5 text-[#4169FF]" />
                                                    : <ChevronDown className="h-3.5 w-3.5 text-[#4169FF]" />
                                                : <ArrowUpDown className="h-3.5 w-3.5 text-slate-400 dark:text-white/30" />}
                                        </button>
                                    ) : col.label}
                                </th>
                            ))}
                            <th className="px-4 py-3 text-right font-semibold text-slate-500 dark:text-white/45">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
                        {paged.length === 0
                            ? <tr><td colSpan={visCols.length + 2} className="py-12 text-center text-slate-400 dark:text-white/30">No users found.</td></tr>
                            : paged.map(user => (
                                <tr key={user.id} className={`transition hover:bg-slate-50 dark:hover:bg-white/[0.02] ${sel.has(user.id) ? 'bg-[#4169FF]/5 dark:bg-[#4169FF]/10' : ''}`}>
                                    <td className="px-4 py-3"><input type="checkbox" checked={sel.has(user.id)} onChange={() => toggleRow(user.id)} className="h-4 w-4 rounded border-slate-300 dark:border-white/20 cursor-pointer" /></td>
                                    {visCols.map(col => (
                                        <td key={String(col.key)} className="px-4 py-3 text-slate-700 dark:text-white/75">
                                            {col.key === 'name'
                                                ? <div className="flex items-center gap-2.5"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4169FF] to-[#7C3AED] text-[11px] font-bold text-white">{user.name[0]}</div><span className="font-medium text-slate-900 dark:text-white">{user.name}</span></div>
                                                : col.key === 'status'
                                                    ? <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${bc(user.status)}`}>{user.status}</span>
                                                    : String(user[col.key])}
                                        </td>
                                    ))}
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-500 dark:text-white/40 transition hover:border-[#4169FF]/40 hover:text-[#4169FF]"><Eye className="h-3.5 w-3.5" /></button>
                                            <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-500 dark:text-white/40 transition hover:border-rose-400/40 hover:text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-slate-500 dark:text-white/40">
                <span>Showing {filtered.length === 0 ? 0 : (page-1)*PER+1}–{Math.min(page*PER, filtered.length)} of {filtered.length}</span>
                <div className="flex items-center gap-1.5">
                    <button onClick={() => setPage(1)} disabled={page === 1} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] disabled:opacity-40 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]"><ChevronLeft className="h-3.5 w-3.5" /></button>
                    <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] disabled:opacity-40 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]"><ChevronLeft className="h-3.5 w-3.5" /></button>
                    {Array.from({length: totalPages}, (_, i) => i+1).filter(p => Math.abs(p-page) <= 2).map(p => (
                        <button key={p} onClick={() => setPage(p)} className={`flex h-7 w-7 items-center justify-center rounded-lg border text-[12px] font-semibold transition ${p === page ? 'border-[#4169FF]/40 bg-[#4169FF]/10 text-[#4169FF] dark:text-[#6B8AFF]' : 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.07] text-slate-600 dark:text-white/60'}`}>{p}</button>
                    ))}
                    <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] disabled:opacity-40 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]"><ChevronRight className="h-3.5 w-3.5" /></button>
                    <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] disabled:opacity-40 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]"><ChevronRight className="h-3.5 w-3.5" /></button>
                </div>
            </div>
        </div>
    );
}

const SIZES = [{id:'sm',label:'Small',maxW:'max-w-sm'},{id:'md',label:'Medium',maxW:'max-w-lg'},{id:'lg',label:'Large',maxW:'max-w-2xl'},{id:'full',label:'Full',maxW:'max-w-5xl'}];

function ModalDemo() {
    const [open, setOpen] = useState<string|null>(null);
    const sz = SIZES.find(s => s.id === open);
    return (
        <div className={card}>
            <SL icon={<LayoutGrid className="h-4 w-4" />} label="Modals — 4 Sizes with Enter/Exit Animation" />
            <p className="mb-5 text-[13px] text-slate-500 dark:text-white/45">Backdrop blur, click outside or Esc to dismiss.</p>
            <div className="flex flex-wrap gap-3">
                {SIZES.map(s => <button key={s.id} onClick={() => setOpen(s.id)} className="rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] px-4 py-2.5 text-[13px] font-semibold text-slate-700 dark:text-white/80 transition hover:border-[#4169FF]/40 hover:bg-[#4169FF]/5 hover:text-[#4169FF]">Open {s.label}</button>)}
            </div>
            {open && sz && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setOpen(null)}>
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" />
                    <div onClick={e => e.stopPropagation()} className={`relative w-full ${sz.maxW} animate-in zoom-in-95 slide-in-from-bottom-4 duration-200 rounded-2xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#13152A] shadow-2xl`}>
                        <div className="flex items-start justify-between border-b border-slate-100 dark:border-white/[0.07] px-6 py-5">
                            <div>
                                <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">{sz.label} Modal</h3>
                                <p className="mt-0.5 text-[13px] text-slate-500 dark:text-white/45">Smooth zoom+slide animation on open and close.</p>
                            </div>
                            <button onClick={() => setOpen(null)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] text-slate-400 dark:text-white/40 transition hover:bg-slate-100 dark:hover:bg-white/[0.06]"><X className="h-4 w-4" /></button>
                        </div>
                        <div className="px-6 py-5">
                            <div className="rounded-xl bg-slate-50 dark:bg-white/[0.04] p-4 text-[13px] text-slate-600 dark:text-white/60 leading-relaxed">
                                This is a {sz.label.toLowerCase()} dialog. Click outside or press Esc to dismiss.
                            </div>
                            {(sz.id === 'lg' || sz.id === 'full') && (
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    {[1,2,3,4].map(i => <div key={i} className="h-20 rounded-xl border border-slate-100 dark:border-white/[0.07] bg-slate-50 dark:bg-white/[0.03] flex items-center justify-center text-[11px] text-slate-400 dark:text-white/30">Content Block {i}</div>)}
                                </div>
                            )}
                        </div>
                        <div className="flex items-center justify-end gap-3 border-t border-slate-100 dark:border-white/[0.07] px-6 py-4">
                            <button onClick={() => setOpen(null)} className="rounded-xl border border-slate-200 dark:border-white/[0.1] px-4 py-2 text-[13px] font-semibold text-slate-600 dark:text-white/60 transition hover:bg-slate-50 dark:hover:bg-white/[0.06]">Cancel</button>
                            <button className="rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] transition hover:opacity-90">Confirm</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ButtonShowcase() {
    const [loading, setLoading] = useState<string|null>(null);
    const sim = (id: string) => { setLoading(id); setTimeout(() => setLoading(null), 2000); };
    const variants = [
        {id:'primary',   label:'Primary',   cls:'bg-gradient-to-r from-[#4169FF] to-[#7C3AED] text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] hover:opacity-90'},
        {id:'secondary', label:'Secondary', cls:'border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-slate-700 dark:text-white/80 hover:bg-slate-50 dark:hover:bg-white/[0.08]'},
        {id:'danger',    label:'Danger',    cls:'bg-rose-500 text-white hover:bg-rose-600'},
        {id:'success',   label:'Success',   cls:'bg-emerald-500 text-white hover:bg-emerald-600'},
        {id:'ghost',     label:'Ghost',     cls:'text-slate-600 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/[0.06]'},
        {id:'outline',   label:'Outline',   cls:'border-2 border-[#4169FF] text-[#4169FF] hover:bg-[#4169FF]/10'},
    ];
    return (
        <div className={card}>
            <SL icon={<ToggleLeft className="h-4 w-4" />} label="Buttons and Loaders" />
            <div className="mb-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">Sizes</p>
                <div className="flex flex-wrap items-center gap-3">
                    {(['sm','md','lg'] as const).map(s => {
                        const h = {sm:'h-8 px-3 text-[12px]', md:'h-10 px-4 text-[13px]', lg:'h-12 px-6 text-[14px]'}[s];
                        return <button key={s} className={`flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] font-semibold text-white transition hover:opacity-90 ${h}`}>{s.toUpperCase()} Button</button>;
                    })}
                </div>
            </div>
            <div className="mb-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">Variants — click to see loading state</p>
                <div className="flex flex-wrap gap-3">
                    {variants.map(v => (
                        <button key={v.id} onClick={() => sim(v.id)} disabled={loading === v.id}
                            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition disabled:opacity-70 ${v.cls}`}>
                            {loading === v.id ? <><Loader2 className="h-4 w-4 animate-spin" /> Loading...</> : v.label}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">Icon Buttons</p>
                <div className="flex flex-wrap gap-2">
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-slate-600 dark:text-white/60 hover:bg-slate-50 dark:hover:bg-white/[0.08] transition"><Plus className="h-4 w-4" /></button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-500 hover:bg-rose-100 transition"><Trash2 className="h-4 w-4" /></button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] text-white transition hover:opacity-90"><Upload className="h-4 w-4" /></button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-slate-600 dark:text-white/60 hover:border-[#4169FF]/40 hover:text-[#4169FF] transition"><Eye className="h-4 w-4" /></button>
                </div>
            </div>
        </div>
    );
}

function ToastDemo() {
    const [toasts, setToasts] = useState<{id:number;label:string;border:string;icon:React.ReactNode;ic:string}[]>([]);
    const TYPES = [
        {label:'Success', border:'border-l-emerald-500', icon:<CheckCircle2  className="h-4 w-4"/>, ic:'text-emerald-500'},
        {label:'Error',   border:'border-l-rose-500',    icon:<XCircle       className="h-4 w-4"/>, ic:'text-rose-500'  },
        {label:'Warning', border:'border-l-amber-500',   icon:<AlertTriangle className="h-4 w-4"/>, ic:'text-amber-500' },
        {label:'Info',    border:'border-l-[#4169FF]',   icon:<Info          className="h-4 w-4"/>, ic:'text-[#4169FF]' },
    ];
    const add = (t: typeof TYPES[number]) => {
        const id = Date.now();
        setToasts(p => [...p, {id, ...t}]);
        setTimeout(() => setToasts(p => p.filter(x => x.id !== id)), 4000);
    };
    return (
        <div className={card}>
            <SL icon={<Info className="h-4 w-4"/>} label="Toaster — 4 Variants, Auto-dismiss after 4s" />
            <div className="flex flex-wrap gap-3">
                {TYPES.map(t => (
                    <button key={t.label} onClick={() => add(t)} className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] px-4 text-[13px] font-semibold text-slate-700 dark:text-white/80 transition hover:bg-slate-50 dark:hover:bg-white/[0.07]">
                        <span className={t.ic}>{t.icon}</span>{t.label}
                    </button>
                ))}
            </div>
            <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 w-80">
                {toasts.map(t => (
                    <div key={t.id} className={`flex items-start gap-3 rounded-2xl border border-l-4 ${t.border} border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#13152A] px-4 py-3.5 shadow-2xl animate-in slide-in-from-right-5 fade-in duration-300`}>
                        <span className={`mt-0.5 shrink-0 ${t.ic}`}>{t.icon}</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-semibold text-slate-900 dark:text-white">{t.label}</p>
                            <p className="text-[12px] text-slate-500 dark:text-white/45">Auto-dismisses in 4 seconds.</p>
                        </div>
                        <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="shrink-0 text-slate-400 dark:text-white/30 hover:text-slate-600 dark:hover:text-white/60 transition"><X className="h-3.5 w-3.5"/></button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function FormDemo() {
    const [sub, setSub] = useState(false);
    const [done, setDone] = useState(false);
    const go = (e: React.FormEvent) => {
        e.preventDefault();
        setSub(true);
        setTimeout(() => { setSub(false); setDone(true); setTimeout(() => setDone(false), 3000); }, 2000);
    };
    const f = 'block w-full h-10 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.04] px-3.5 text-[13px] text-slate-700 dark:text-white/80 placeholder:text-slate-400 dark:placeholder:text-white/30 outline-none focus:border-[#4169FF]/50 focus:ring-2 focus:ring-[#4169FF]/10 transition';
    const l = 'block mb-1.5 text-[12px] font-semibold text-slate-600 dark:text-white/60';
    return (
        <div className={card}>
            <SL icon={<FormInput className="h-4 w-4"/>} label="Professional Form — Grid Layout with 3 Sections" />
            <form onSubmit={go} className="space-y-6">
                <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">Personal Information</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div><label className={l}>First Name <span className="text-rose-500">*</span></label><input placeholder="Aarav" className={f} required /></div>
                        <div><label className={l}>Last Name <span className="text-rose-500">*</span></label><input placeholder="Sharma" className={f} required /></div>
                        <div className="sm:col-span-2"><label className={l}>Email <span className="text-rose-500">*</span></label><input type="email" placeholder="aarav@nexora.dev" className={f} required /></div>
                        <div><label className={l}>Phone</label><input type="tel" placeholder="+91 98765 43210" className={f} /></div>
                        <div><label className={l}>Date of Birth</label><input type="date" className={f} /></div>
                    </div>
                </div>
                <div className="border-t border-slate-100 dark:border-white/[0.07]" />
                <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">Role and Access</p>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div><label className={l}>Role <span className="text-rose-500">*</span></label><select className={`${f} cursor-pointer`} required><option value="">Select…</option>{['Admin','Developer','Designer','QA','Manager','DevOps'].map(r => <option key={r}>{r}</option>)}</select></div>
                        <div><label className={l}>Department</label><select className={`${f} cursor-pointer`}><option>Engineering</option><option>Design</option><option>Product</option></select></div>
                        <div><label className={l}>Status</label><select className={`${f} cursor-pointer`}><option>Active</option><option>Inactive</option><option>Pending</option></select></div>
                    </div>
                </div>
                <div className="border-t border-slate-100 dark:border-white/[0.07]" />
                <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/30">About</p>
                    <div><label className={l}>Bio</label><textarea placeholder="Tell us about yourself…" rows={3} className={`${f} h-auto py-3 resize-none`} /></div>
                    <div className="mt-4 flex items-center gap-3">
                        <input type="checkbox" id="tos" className="h-4 w-4 rounded border-slate-300 dark:border-white/20 cursor-pointer" />
                        <label htmlFor="tos" className="text-[13px] text-slate-600 dark:text-white/55 cursor-pointer">I agree to the <span className="text-[#4169FF] font-semibold">Terms</span> and <span className="text-[#4169FF] font-semibold">Privacy Policy</span></label>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 dark:border-white/[0.07] bg-slate-50 dark:bg-white/[0.02] px-5 py-4">
                    <button type="button" className="text-[13px] font-medium text-slate-500 dark:text-white/40 hover:text-slate-800 dark:hover:text-white/70 transition">Reset</button>
                    <div className="flex items-center gap-3">
                        <button type="button" className="h-10 rounded-xl border border-slate-200 dark:border-white/[0.1] px-5 text-[13px] font-semibold text-slate-600 dark:text-white/70 transition hover:bg-slate-100 dark:hover:bg-white/[0.06]">Save Draft</button>
                        <button type="submit" disabled={sub} className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#4169FF] to-[#7C3AED] px-6 text-[13px] font-semibold text-white shadow-[0_4px_16px_rgba(65,105,255,0.3)] transition hover:opacity-90 disabled:opacity-70">
                            {sub ? <><Loader2 className="h-4 w-4 animate-spin"/> Submitting…</> : done ? <><CheckCircle2 className="h-4 w-4"/> Saved!</> : 'Submit'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

function SkeletonDemo() {
    return (
        <div className={card}>
            <SL icon={<Palette className="h-4 w-4"/>} label="Skeleton Loaders" />
            <div className="animate-pulse space-y-5">
                <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-slate-200 dark:bg-white/[0.08]"/>
                    <div className="flex-1 space-y-2.5">
                        <div className="h-4 w-3/4 rounded-full bg-slate-200 dark:bg-white/[0.08]"/>
                        <div className="h-3 w-1/2 rounded-full bg-slate-100 dark:bg-white/[0.05]"/>
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-3">
                    {[...Array(4)].map((_,i) => <div key={i} className="h-20 rounded-xl bg-slate-100 dark:bg-white/[0.05]"/>)}
                </div>
                <div className="space-y-2">
                    {[100,85,70,55].map((w,i) => <div key={i} className="h-3 rounded-full bg-slate-100 dark:bg-white/[0.05]" style={{width:`${w}%`}}/>)}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 rounded-xl bg-slate-100 dark:bg-white/[0.05]"/>
                    <div className="space-y-2.5 pt-1">
                        {[...Array(5)].map((_,i) => <div key={i} className="h-3 rounded-full bg-slate-100 dark:bg-white/[0.05]" style={{width:`${90-i*12}%`}}/>)}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function UILab() {
    const [tab, setTab] = useState('table');
    const tabs = [
        {id:'table',    label:'Data Table', icon:<Table2     className="h-4 w-4"/>},
        {id:'modal',    label:'Modals',      icon:<LayoutGrid className="h-4 w-4"/>},
        {id:'buttons',  label:'Buttons',     icon:<ToggleLeft className="h-4 w-4"/>},
        {id:'toast',    label:'Toaster',     icon:<Info       className="h-4 w-4"/>},
        {id:'form',     label:'Forms',       icon:<FormInput  className="h-4 w-4"/>},
        {id:'skeleton', label:'Skeletons',   icon:<Palette    className="h-4 w-4"/>},
    ];
    return (
        <AppLayout>
            <Head title="UI Lab" />
            <div className="min-h-full px-4 py-6 lg:px-8">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4169FF] to-[#7C3AED] text-white"><Palette className="h-5 w-5"/></div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">UI Lab</h1>
                        <p className="text-sm text-slate-500 dark:text-white/45">Component library and design system showcase</p>
                    </div>
                </div>
                <div className="mb-6 flex flex-wrap gap-2">
                    {tabs.map(t => (
                        <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-semibold transition ${tab===t.id ? 'border-[#4169FF]/40 bg-[#4169FF]/10 text-[#4169FF] dark:text-[#6B8AFF]' : 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-slate-600 dark:text-white/60 hover:bg-slate-50 dark:hover:bg-white/[0.07]'}`}>
                            {t.icon}{t.label}
                        </button>
                    ))}
                </div>
                {tab==='table'    && <DataTable />}
                {tab==='modal'    && <ModalDemo />}
                {tab==='buttons'  && <ButtonShowcase />}
                {tab==='toast'    && <ToastDemo />}
                {tab==='form'     && <FormDemo />}
                {tab==='skeleton' && <SkeletonDemo />}
            </div>
        </AppLayout>
    );
}