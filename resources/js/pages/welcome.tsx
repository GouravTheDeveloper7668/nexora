import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import MainLayout from '@/components/mainlayout';

/* ============================================================================
   NEXORA — Real-Time Collaborative Engineering Platform
   Light-theme landing page (converted from static HTML/Tailwind/vanilla JS)
   ========================================================================== */

/* ---------------------------------------------------------------------------
   Shared helpers
   ------------------------------------------------------------------------- */

function addRipple(e: React.MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const span = document.createElement('span');
    span.className = 'ripple-el';
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(span);
    window.setTimeout(() => span.remove(), 620);
}

function scrollToId(e: React.MouseEvent<HTMLAnchorElement>, id: string, onDone?: () => void) {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
    onDone?.();
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${className}`}
        >
            {children}
        </div>
    );
}

/* ---------------------------------------------------------------------------
   Hero + dashboard preview
   ------------------------------------------------------------------------- */

const ACTIVITY_FEED = [
    { name: 'Sonu', text: 'deployed the hotfix to staging.' },
    { name: 'Priya', text: 'left a comment on the PR.' },
    { name: 'Rahul', text: 'started a screen share.' },
    { name: 'Aman', text: 'marked task "Retry queue" as done.' },
    { name: 'Sonu', text: 'reacted to your message.' },
];

const GRADIENTS = ['from-[#3D5AFE] to-[#06B6D4]', 'from-[#7C3AED] to-[#9333EA]', 'from-[#06B6D4] to-[#3D5AFE]', 'from-[#9333EA] to-[#7C3AED]'];

const TOAST_MESSAGES = ['Rahul joined orbit-core', 'Build #482 passed', 'Priya started a video call', 'New task assigned to you'];

function DashboardPreview() {
    const [chatLog, setChatLog] = useState([
        { name: 'Sonu', text: 'pushed a fix to the scheduler queue.', grad: GRADIENTS[0] },
        { name: 'Priya', text: 'can we pair on the Redis retry logic?', grad: GRADIENTS[1] },
    ]);
    const feedIndexRef = useRef(0);

    useEffect(() => {
        const id = window.setInterval(() => {
            const next = ACTIVITY_FEED[feedIndexRef.current % ACTIVITY_FEED.length];
            const grad = GRADIENTS[feedIndexRef.current % GRADIENTS.length];
            feedIndexRef.current += 1;
            setChatLog((prev) => {
                const updated = [...prev, { name: next.name, text: next.text, grad }];
                return updated.length > 4 ? updated.slice(updated.length - 4) : updated;
            });
        }, 3800);
        return () => window.clearInterval(id);
    }, []);

    const [toastIdx, setToastIdx] = useState(0);
    const [toastVisible, setToastVisible] = useState(true);

    useEffect(() => {
        const id = window.setInterval(() => {
            setToastVisible(false);
            window.setTimeout(() => {
                setToastIdx((i) => (i + 1) % TOAST_MESSAGES.length);
                setToastVisible(true);
            }, 400);
        }, 4200);
        return () => window.clearInterval(id);
    }, []);

    return (
        <div className="relative mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-8">
            <div
                className="pointer-events-none absolute -inset-6 rounded-[28px] opacity-50 blur-2xl"
                style={{ background: 'linear-gradient(120deg, rgba(61,90,254,0.18), rgba(124,58,237,0.12))' }}
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#E7E9F1] bg-white shadow-[0_40px_100px_-30px_rgba(15,23,42,0.25)]">
                <div className="flex items-center gap-2 border-b border-[#E7E9F1] bg-[#FAFBFD] px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                    <span className="ml-3 font-mono text-[11.5px] text-[#9096A8]">app.nexora.dev/room/orbit-core</span>
                </div>

                <div className="flex h-[520px] flex-col sm:h-[420px] sm:flex-row">
                    {/* Sidebar */}
                    <div className="hidden w-[220px] shrink-0 flex-col gap-1 border-r border-[#E7E9F1] bg-[#FAFBFD] p-3.5 sm:flex">
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#8A90A2]">
                            <i className="fa-solid fa-house w-4" /> Overview
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-[#EEF1FB] px-2.5 py-2 text-[12.5px] font-medium text-[#10121B]">
                            <i className="fa-solid fa-hashtag w-4 text-[#3D5AFE]" /> orbit-core
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#8A90A2]">
                            <i className="fa-solid fa-hashtag w-4" /> payments-svc
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-[#8A90A2]">
                            <i className="fa-solid fa-code-branch w-4" /> release/2.4
                        </div>

                        <div className="mb-1.5 mt-4 px-2.5 text-[10px] font-semibold tracking-wide text-[#9096A8]">ONLINE — 4</div>
                        <div className="flex flex-col gap-1.5 px-2.5">
                            <div className="flex items-center gap-2 text-[12px] text-[#4B5165]">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Sonu Verma
                            </div>
                            <div className="flex items-center gap-2 text-[12px] text-[#4B5165]">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Rahul Sen
                            </div>
                            <div className="flex items-center gap-2 text-[12px] text-[#4B5165]">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Priya Nair
                            </div>
                            <div className="flex items-center gap-2 text-[12px] text-[#B3B8C6]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                                Aman Gupta
                            </div>
                        </div>
                    </div>

                    <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
                        {/* Chat */}
                        <div className="flex min-h-0 flex-1 flex-col border-r border-[#E7E9F1]">
                            <div className="flex items-center justify-between border-b border-[#E7E9F1] px-4 py-2.5">
                                <span className="text-[12.5px] font-semibold text-[#10121B]"># orbit-core</span>
                                <span className="text-[10.5px] text-[#9096A8]">14 members</span>
                            </div>
                            <div className="flex flex-1 flex-col gap-3 overflow-hidden px-4 py-3 text-[12px]">
                                {chatLog.map((msg, i) => (
                                    <div key={i} className="flex animate-[fadeIn_.4s_ease] gap-2">
                                        <div className={`h-6 w-6 shrink-0 rounded-full bg-gradient-to-br ${msg.grad}`} />
                                        <div>
                                            <span className="font-semibold text-[#10121B]">{msg.name}</span>{' '}
                                            <span className="text-[#5B6172]">{msg.text}</span>
                                        </div>
                                    </div>
                                ))}
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#3D5AFE]" />
                                    <div className="flex items-center gap-1 rounded-lg bg-[#F1F3F9] px-2.5 py-1.5 text-[#9096A8]">
                                        <span className="typing-dot h-1 w-1 rounded-full bg-[#9096A8]" />
                                        <span className="typing-dot h-1 w-1 rounded-full bg-[#9096A8]" />
                                        <span className="typing-dot h-1 w-1 rounded-full bg-[#9096A8]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Code editor */}
                        <div className="flex min-h-0 flex-1 flex-col bg-[#FAFBFD]">
                            <div className="flex items-center justify-between border-b border-[#E7E9F1] px-4 py-2.5">
                                <span className="font-mono text-[12px] text-[#4B5165]">queue-worker.ts</span>
                                <span className="flex items-center gap-1 text-[10.5px] text-emerald-600">
                                    <i className="fa-solid fa-circle text-[6px]" /> live
                                </span>
                            </div>
                            <pre className="flex-1 overflow-hidden px-4 py-3 font-mono text-[11px] leading-relaxed text-[#4B5165]">
                                <span className="text-[#7C3AED]">function</span> <span className="text-[#0E7490]">retryJob</span>(job) {'{'}
                                {'\n'}  <span className="text-[#7C3AED]">let</span> attempt = 0;
                                {'\n'}  <span className="text-[#7C3AED]">while</span> (attempt &lt; 3) {'{'}
                                {'\n'}    <span className="text-[#9096A8]">// exponential backoff</span>
                                {'\n'}    attempt++;
                                {'\n'}  {'}'}
                                {'\n'}
                                {'}'}
                                <span className="caret text-[#0E7490]" />
                            </pre>
                        </div>
                    </div>
                </div>

                {/* notification toast */}
                <div
                    className="absolute bottom-4 right-4 hidden max-w-[240px] items-center gap-2.5 rounded-xl border border-[#E7E9F1] bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur transition-all duration-300 sm:flex"
                    style={{ opacity: toastVisible ? 1 : 0, transform: toastVisible ? 'translateY(0)' : 'translateY(6px)' }}
                >
                    <i className="fa-solid fa-bell text-[13px] text-[#0E7490]" />
                    <span className="text-[11.5px] text-[#4B5165]">{TOAST_MESSAGES[toastIdx]}</span>
                </div>
            </div>
        </div>
    );
}

function Hero() {
    return (
        <section id="top" className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.045) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                    maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
                }}
            />
            <div
                className="pointer-events-none absolute left-1/2 top-[-10%] h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
                style={{ background: 'radial-gradient(closest-side, rgba(61,90,254,0.22), transparent 70%)' }}
            />

            <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E7E9F1] bg-white px-3 py-1.5 text-[12px] font-medium text-[#4B5165] shadow-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="pulse-dot absolute inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    All systems operational
                </div>

                <h1 className="mx-auto max-w-4xl text-[2.35rem] font-extrabold leading-[1.12] tracking-tight text-[#10121B] sm:text-6xl sm:leading-[1.08]">
                    Where Engineering Happens in <span className="bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] bg-clip-text text-transparent">Real Time</span>.
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-relaxed text-[#5B6172] sm:text-lg">
                    NEXORA is a real-time collaborative engineering platform where teams communicate, code, learn, and build together — from anywhere.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href="#platform"
                        onClick={(e) => {
                            scrollToId(e, '#platform');
                            addRipple(e);
                        }}
                        className="ripple relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(61,90,254,0.55)] transition hover:brightness-105 sm:w-auto"
                    >
                        Explore Platform
                    </a>
                    <a
                        href="#architecture"
                        onClick={(e) => {
                            scrollToId(e, '#architecture');
                            addRipple(e);
                        }}
                        className="ripple relative w-full overflow-hidden rounded-lg border border-[#E7E9F1] bg-white px-6 py-3 text-[14.5px] font-semibold text-[#2B3145] transition hover:border-[#C7CCDC] hover:bg-[#F7F8FC] sm:w-auto"
                    >
                        View Architecture <i className="fa-solid fa-arrow-right-long ml-1.5 text-[12px]" />
                    </a>
                </div>
            </div>

            <DashboardPreview />
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Real-time section
   ------------------------------------------------------------------------- */

const REALTIME_CARDS = [
    {
        icon: 'fa-comments',
        color: '#3D5AFE',
        title: 'Real-Time Chat',
        desc: 'WebSocket-powered communication with presence, typing indicators, reactions and read receipts.',
    },
    {
        icon: 'fa-video',
        color: '#7C3AED',
        title: 'Video Meetings',
        desc: 'Browser-based video over WebRTC with screen sharing, participant presence and meeting controls.',
    },
    {
        icon: 'fa-people-arrows',
        color: '#0E7490',
        title: 'Collaborative Workspace',
        desc: 'Multiple people work in the same board, task space and engineering environment at once.',
    },
    {
        icon: 'fa-bolt',
        color: '#9333EA',
        title: 'Live Notifications',
        desc: 'Events propagate instantly across every connected client — no constant polling required.',
    },
];

function RealtimeSection() {
    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Built for Real-Time Collaboration</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        Every action inside NEXORA — a message, a cursor move, a completed task — propagates to every connected client in
                        milliseconds. People, actions, and data stay in sync without refreshing, polling, or waiting.
                    </p>
                </Reveal>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {REALTIME_CARDS.map((card, i) => (
                        <Reveal key={card.title} delay={i * 60}>
                            <div className="card-lift h-full rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm">
                                <div
                                    className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border"
                                    style={{ backgroundColor: `${card.color}14`, borderColor: `${card.color}33` }}
                                >
                                    <i className={`fa-solid ${card.icon} text-[16px]`} style={{ color: card.color }} />
                                </div>
                                <h3 className="mb-2 text-[15px] font-semibold text-[#10121B]">{card.title}</h3>
                                <p className="text-[13px] leading-relaxed text-[#5B6172]">{card.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Platform features
   ------------------------------------------------------------------------- */

const PLATFORM_FEATURES = [
    { icon: 'fa-comment-dots', color: '#3D5AFE', title: 'Real-Time Chat', desc: 'Channels, threads and DMs synced instantly.' },
    { icon: 'fa-video', color: '#7C3AED', title: 'Video Meetings', desc: 'Low-latency calls with adaptive quality.' },
    { icon: 'fa-display', color: '#0E7490', title: 'Screen Sharing', desc: 'Share a tab, window, or full display.' },
    { icon: 'fa-chalkboard', color: '#9333EA', title: 'Collaborative Blackboard', desc: 'A shared canvas for diagrams and ideas.' },
    { icon: 'fa-code', color: '#3D5AFE', title: 'Collaborative Code Editor', desc: 'Multiple cursors, one file, zero conflicts.' },
    { icon: 'fa-diagram-project', color: '#0E7490', title: 'DSA Visualizer', desc: 'Watch algorithms run step by step.' },
    { icon: 'fa-list-check', color: '#7C3AED', title: 'Task Management', desc: 'Boards, sprints and assignments in sync.' },
    { icon: 'fa-bell', color: '#9333EA', title: 'Notification Engine', desc: 'Event-driven alerts across every client.' },
    { icon: 'fa-folder-open', color: '#0E7490', title: 'File Sharing', desc: 'Drop files directly into any room.' },
    { icon: 'fa-chart-line', color: '#3D5AFE', title: 'Analytics', desc: 'Track engineering velocity over time.' },
    { icon: 'fa-user-shield', color: '#7C3AED', title: 'Role-Based Access Control', desc: 'Fine-grained permissions per workspace.' },
    { icon: 'fa-clipboard-list', color: '#9333EA', title: 'Audit Logs', desc: 'A traceable record of every change.' },
];

function PlatformFeatures() {
    return (
        <section id="platform" className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 id="features" className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl scroll-mt-24">
                        One Platform. Multiple Engineering Workflows.
                    </h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        Communication, code, and coordination, in one connected surface — so teams stop switching tools mid-thought.
                    </p>
                </Reveal>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {PLATFORM_FEATURES.map((f, i) => (
                        <Reveal key={f.title} delay={(i % 3) * 60}>
                            <div className="card-lift flex h-full items-start gap-4 rounded-2xl border border-[#E7E9F1] bg-white p-5 shadow-sm">
                                <i className={`fa-solid ${f.icon} w-6 pt-0.5 text-[17px]`} style={{ color: f.color }} />
                                <div>
                                    <h4 className="mb-1 text-[14px] font-semibold text-[#10121B]">{f.title}</h4>
                                    <p className="text-[12.5px] text-[#5B6172]">{f.desc}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Collaborative code editor section
   ------------------------------------------------------------------------- */

function CodeEditorSection() {
    return (
        <section className="relative overflow-hidden border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
                <Reveal>
                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#10121B] sm:text-4xl">Code Together. In Real Time.</h2>
                    <p className="mt-5 text-[15px] leading-relaxed text-[#5B6172]">
                        Open the same file with your team and see every keystroke, selection, and cursor move as it happens. NEXORA's
                        collaborative editor is built for pairing, reviewing, and debugging together — without leaving the room.
                    </p>
                    <ul className="mt-7 space-y-3.5">
                        <li className="flex items-center gap-3 text-[13.5px] text-[#2B3145]">
                            <i className="fa-solid fa-i-cursor w-4 text-[#3D5AFE]" />
                            Multiple live cursors with named presence
                        </li>
                        <li className="flex items-center gap-3 text-[13.5px] text-[#2B3145]">
                            <i className="fa-solid fa-code-compare w-4 text-[#7C3AED]" />
                            Conflict-free simultaneous edits
                        </li>
                        <li className="flex items-center gap-3 text-[13.5px] text-[#2B3145]">
                            <i className="fa-solid fa-comment-dots w-4 text-[#0E7490]" />
                            Inline discussion tied to a line of code
                        </li>
                    </ul>
                </Reveal>

                <Reveal className="relative">
                    <div className="overflow-hidden rounded-2xl border border-[#E7E9F1] bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.25)]">
                        <div className="flex items-center justify-between border-b border-[#E7E9F1] bg-[#FAFBFD] px-4 py-3">
                            <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                                <span className="ml-3 font-mono text-[11.5px] text-[#9096A8]">sort.js</span>
                            </div>
                            <span className="flex items-center gap-1.5 rounded-md bg-[#F1F3F9] px-2 py-1 text-[11px] text-[#5B6172]">
                                <i className="fa-solid fa-user-group text-[10px]" /> 3 users editing
                            </span>
                        </div>

                        <div className="relative overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.9]">
                            <pre className="text-[#2B3145]">
                                <span className="mr-3 text-[#C2C6D6]">1</span>
                                <span className="text-[#7C3AED]">function</span> <span className="text-[#0E7490]">bubbleSort</span>(arr) {'{'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">2</span>  <span className="text-[#7C3AED]">for</span> (
                                <span className="text-[#7C3AED]">let</span> i = 0; i &lt; arr.length; i++) {'{'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">3</span>    <span className="text-[#7C3AED]">for</span> (
                                <span className="text-[#7C3AED]">let</span> j = 0; j &lt; arr.length - i - 1; j++) {'{'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">4</span>      <span className="text-[#7C3AED]">if</span> (arr[j] &gt;
                                arr[j + 1]) {'{'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">5</span>        [arr[j], arr[j + 1]] =
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">6</span>          [arr[j + 1], arr[j]];
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">7</span>      {'}'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">8</span>    {'}'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">9</span>  {'}'}
                                {'\n'}
                                <span className="mr-3 text-[#C2C6D6]">10</span>
                                {'}'}
                            </pre>

                            <span className="absolute" style={{ top: 34, left: 158 }}>
                                <span className="block h-[15px] w-[2px] bg-[#3D5AFE]" />
                                <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-[#3D5AFE] px-1.5 py-0.5 text-[9.5px] text-white">
                                    Sonu
                                </span>
                            </span>
                            <span className="absolute" style={{ top: 72, left: 236 }}>
                                <span className="block h-[15px] w-[2px] bg-[#7C3AED]" />
                                <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-[#7C3AED] px-1.5 py-0.5 text-[9.5px] text-white">
                                    Rahul
                                </span>
                            </span>
                            <span className="absolute" style={{ top: 129, left: 108 }}>
                                <span className="block h-[15px] w-[2px] bg-[#06B6D4]" />
                                <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-[#06B6D4] px-1.5 py-0.5 text-[9.5px] text-[#053345]">
                                    Priya
                                </span>
                            </span>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   DSA Lab (interactive bubble-sort visualizer)
   ------------------------------------------------------------------------- */

type SortStep = { type: 'compare' | 'swap' | 'done'; i?: number; j?: number; snapshot?: number[] };

const BASE_ARRAY = [72, 31, 94, 15, 48, 63, 27, 85];

function computeSteps(a: number[]): SortStep[] {
    const steps: SortStep[] = [];
    const work = a.slice();
    const n = work.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            steps.push({ type: 'compare', i: j, j: j + 1 });
            if (work[j] > work[j + 1]) {
                const tmp = work[j];
                work[j] = work[j + 1];
                work[j + 1] = tmp;
                steps.push({ type: 'swap', i: j, j: j + 1, snapshot: work.slice() });
            }
        }
    }
    steps.push({ type: 'done' });
    return steps;
}

function DsaLab() {
    const [arr, setArr] = useState<number[]>(BASE_ARRAY);
    const [comparisons, setComparisons] = useState(0);
    const [swaps, setSwaps] = useState(0);
    const [speed, setSpeed] = useState(3);
    const [activeIdx, setActiveIdx] = useState<number[]>([]);
    const [activeType, setActiveType] = useState<'compare' | 'swap' | null>(null);
    const [isPaused, setIsPaused] = useState(true);
    const [isFinished, setIsFinished] = useState(false);

    const stepsRef = useRef<SortStep[]>(computeSteps(BASE_ARRAY));
    const pointerRef = useRef(0);
    const timerRef = useRef<number | undefined>(undefined);
    const speedRef = useRef(3);
    const pausedRef = useRef(true);
    const finishedRef = useRef(false);

    useEffect(() => {
        speedRef.current = speed;
    }, [speed]);

    const stepForward = useCallback(() => {
        if (pausedRef.current) return;
        const steps = stepsRef.current;
        const step = steps[pointerRef.current];
        if (!step) return;

        if (step.type === 'compare') {
            setComparisons((c) => c + 1);
            setActiveIdx([step.i as number, step.j as number]);
            setActiveType('compare');
        } else if (step.type === 'swap') {
            setSwaps((s) => s + 1);
            setActiveIdx([step.i as number, step.j as number]);
            setActiveType('swap');
            setArr(step.snapshot as number[]);
        } else {
            pausedRef.current = true;
            finishedRef.current = true;
            setIsPaused(true);
            setIsFinished(true);
            setActiveType(null);
            return;
        }

        pointerRef.current += 1;
        const delay = 720 - speedRef.current * 120;
        timerRef.current = window.setTimeout(stepForward, delay);
    }, []);

    const reset = useCallback(() => {
        window.clearTimeout(timerRef.current);
        pausedRef.current = true;
        finishedRef.current = false;
        setIsPaused(true);
        setIsFinished(false);
        setArr(BASE_ARRAY.slice());
        stepsRef.current = computeSteps(BASE_ARRAY);
        pointerRef.current = 0;
        setComparisons(0);
        setSwaps(0);
        setActiveIdx([]);
        setActiveType(null);
    }, []);

    const start = useCallback(() => {
        if (finishedRef.current) reset();
        if (!pausedRef.current) return;
        pausedRef.current = false;
        setIsPaused(false);
        stepForward();
    }, [reset, stepForward]);

    const pause = useCallback(() => {
        pausedRef.current = true;
        setIsPaused(true);
        window.clearTimeout(timerRef.current);
    }, []);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const maxVal = 100;

    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-12 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Understand Algorithms. Don't Just Memorize Them.</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        A live visualizer built into the platform, so learning a pattern and practicing it happen in the same place.
                    </p>
                </Reveal>

                <Reveal>
                    <div className="rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm sm:p-8">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <i className="fa-solid fa-diagram-project text-[16px] text-[#3D5AFE]" />
                                <span className="text-[14px] font-semibold text-[#10121B]">Algorithm: Bubble Sort</span>
                            </div>
                            <div className="flex flex-wrap gap-2 font-mono text-[11.5px]">
                                <span className="rounded-md bg-[#F1F3F9] px-2.5 py-1 text-[#5B6172]">
                                    Complexity: <span className="text-[#10121B]">O(n&sup2;)</span>
                                </span>
                                <span className="rounded-md bg-[#F1F3F9] px-2.5 py-1 text-[#5B6172]">
                                    Comparisons: <span className="text-[#10121B]">{comparisons}</span>
                                </span>
                                <span className="rounded-md bg-[#F1F3F9] px-2.5 py-1 text-[#5B6172]">
                                    Swaps: <span className="text-[#10121B]">{swaps}</span>
                                </span>
                            </div>
                        </div>

                        <div className="mb-8 flex h-[180px] items-end justify-center gap-2.5 px-2 sm:gap-4">
                            {arr.map((val, idx) => {
                                const isActive = activeIdx.includes(idx);
                                const bg = isFinished
                                    ? 'linear-gradient(180deg, #10B981, #06B6D4)'
                                    : 'linear-gradient(180deg, #3D5AFE, #7C3AED)';
                                return (
                                    <div key={idx} className="flex max-w-[64px] flex-1 flex-col items-center gap-2">
                                        <span className="font-mono text-[10.5px] text-[#5B6172]">{val}</span>
                                        <div
                                            className="sort-bar w-full rounded-t-md transition-[height,filter] duration-200"
                                            style={{
                                                height: `${(val / maxVal) * 130}px`,
                                                background: bg,
                                                filter: isActive ? (activeType === 'swap' ? 'brightness(1.5) hue-rotate(20deg)' : 'brightness(1.3)') : 'none',
                                            }}
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={(e) => {
                                    addRipple(e);
                                    start();
                                }}
                                disabled={!isPaused && !isFinished}
                                className="ripple relative overflow-hidden rounded-lg bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] px-4 py-2 text-[13px] font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <i className="fa-solid fa-play mr-1.5 text-[11px]" />
                                {isFinished ? 'Restart' : 'Start'}
                            </button>
                            <button
                                onClick={(e) => {
                                    addRipple(e);
                                    pause();
                                }}
                                disabled={isPaused}
                                className="ripple relative overflow-hidden rounded-lg border border-[#E7E9F1] px-4 py-2 text-[13px] font-medium text-[#2B3145] transition hover:bg-[#F1F3F9] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <i className="fa-solid fa-pause mr-1.5 text-[11px]" />
                                Pause
                            </button>
                            <button
                                onClick={(e) => {
                                    addRipple(e);
                                    reset();
                                }}
                                className="ripple relative overflow-hidden rounded-lg border border-[#E7E9F1] px-4 py-2 text-[13px] font-medium text-[#2B3145] transition hover:bg-[#F1F3F9]"
                            >
                                <i className="fa-solid fa-rotate-left mr-1.5 text-[11px]" />
                                Reset
                            </button>
                            <label className="ml-2 flex items-center gap-2 text-[12px] text-[#5B6172]">
                                Speed
                                <input
                                    type="range"
                                    min={1}
                                    max={5}
                                    value={speed}
                                    onChange={(e) => setSpeed(Number(e.target.value))}
                                    className="w-24 accent-[#3D5AFE]"
                                />
                            </label>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Blackboard section
   ------------------------------------------------------------------------- */

function BlackboardSection() {
    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mx-auto mb-12 max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Think Together. Draw Together.</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        A shared canvas for whiteboarding system designs, sketching flows, and thinking out loud as a team.
                    </p>
                </Reveal>

                <Reveal className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E7E9F1] bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#E7E9F1] bg-[#FAFBFD] px-4 py-3">
                        <span className="font-mono text-[12px] text-[#9096A8]">board / system-design-v2</span>
                        <div className="flex items-center -space-x-2">
                            <div className="h-6 w-6 rounded-full border-2 border-white bg-gradient-to-br from-[#3D5AFE] to-[#06B6D4]" />
                            <div className="h-6 w-6 rounded-full border-2 border-white bg-gradient-to-br from-[#7C3AED] to-[#9333EA]" />
                            <div className="h-6 w-6 rounded-full border-2 border-white bg-gradient-to-br from-[#06B6D4] to-[#3D5AFE]" />
                        </div>
                    </div>

                    <svg viewBox="0 0 800 340" className="h-[280px] w-full sm:h-[340px]" role="img" aria-label="Whiteboard mockup showing connected shapes representing a system design">
                        <rect x="0" y="0" width="800" height="340" fill="#FFFFFF" />
                        <g stroke="rgba(15,23,42,0.05)" strokeWidth={1}>
                            <line x1="0" y1="42" x2="800" y2="42" />
                            <line x1="0" y1="84" x2="800" y2="84" />
                            <line x1="0" y1="126" x2="800" y2="126" />
                            <line x1="0" y1="168" x2="800" y2="168" />
                            <line x1="0" y1="210" x2="800" y2="210" />
                            <line x1="0" y1="252" x2="800" y2="252" />
                            <line x1="0" y1="294" x2="800" y2="294" />
                            <line x1="80" y1="0" x2="80" y2="340" />
                            <line x1="160" y1="0" x2="160" y2="340" />
                            <line x1="240" y1="0" x2="240" y2="340" />
                            <line x1="320" y1="0" x2="320" y2="340" />
                            <line x1="400" y1="0" x2="400" y2="340" />
                            <line x1="480" y1="0" x2="480" y2="340" />
                            <line x1="560" y1="0" x2="560" y2="340" />
                            <line x1="640" y1="0" x2="640" y2="340" />
                            <line x1="720" y1="0" x2="720" y2="340" />
                        </g>

                        <rect x="60" y="60" width="130" height="56" rx="10" fill="rgba(61,90,254,0.08)" stroke="#3D5AFE" strokeWidth={1.5} />
                        <text x="125" y="93" fill="#1E2A6B" fontSize="13" textAnchor="middle" fontFamily="Inter">
                            Client
                        </text>

                        <path d="M190 88 L 300 88" stroke="#3D5AFE" strokeWidth={1.5} fill="none" markerEnd="url(#arrow1)" />

                        <rect x="300" y="60" width="150" height="56" rx="10" fill="rgba(124,58,237,0.08)" stroke="#7C3AED" strokeWidth={1.5} />
                        <text x="375" y="93" fill="#3E2274" fontSize="13" textAnchor="middle" fontFamily="Inter">
                            API Gateway
                        </text>

                        <path d="M375 116 L 375 190" stroke="#7C3AED" strokeWidth={1.5} fill="none" markerEnd="url(#arrow2)" />

                        <rect x="230" y="190" width="140" height="56" rx="10" fill="rgba(6,182,212,0.08)" stroke="#0E7490" strokeWidth={1.5} />
                        <text x="300" y="223" fill="#0B4552" fontSize="13" textAnchor="middle" fontFamily="Inter">
                            Auth Service
                        </text>

                        <rect x="400" y="190" width="140" height="56" rx="10" fill="rgba(6,182,212,0.08)" stroke="#0E7490" strokeWidth={1.5} />
                        <text x="470" y="223" fill="#0B4552" fontSize="13" textAnchor="middle" fontFamily="Inter">
                            Room Service
                        </text>

                        <path d="M470 246 L 470 290" stroke="#0E7490" strokeWidth={1.5} fill="none" markerEnd="url(#arrow3)" />
                        <rect x="400" y="290" width="140" height="40" rx="10" fill="rgba(147,51,234,0.08)" stroke="#9333EA" strokeWidth={1.5} />
                        <text x="470" y="315" fill="#4A1B7A" fontSize="12.5" textAnchor="middle" fontFamily="Inter">
                            Redis Pub/Sub
                        </text>

                        <ellipse cx="620" cy="160" rx="34" ry="18" fill="none" stroke="rgba(15,23,42,0.35)" strokeWidth={1.5} strokeDasharray="4 3" />
                        <text x="620" y="164" fill="rgba(15,23,42,0.5)" fontSize="11" textAnchor="middle" fontFamily="Inter">
                            idea?
                        </text>

                        <circle cx="140" cy="260" r="4" fill="#3D5AFE" />
                        <text x="150" y="264" fill="rgba(15,23,42,0.55)" fontSize="10.5" fontFamily="Inter">
                            Sonu
                        </text>
                        <circle cx="560" cy="70" r="4" fill="#7C3AED" />
                        <text x="570" y="74" fill="rgba(15,23,42,0.55)" fontSize="10.5" fontFamily="Inter">
                            Priya
                        </text>

                        <defs>
                            <marker id="arrow1" markerWidth={8} markerHeight={8} refX={6} refY={3} orient="auto">
                                <path d="M0,0 L6,3 L0,6 Z" fill="#3D5AFE" />
                            </marker>
                            <marker id="arrow2" markerWidth={8} markerHeight={8} refX={6} refY={3} orient="auto">
                                <path d="M0,0 L6,3 L0,6 Z" fill="#7C3AED" />
                            </marker>
                            <marker id="arrow3" markerWidth={8} markerHeight={8} refX={6} refY={3} orient="auto">
                                <path d="M0,0 L6,3 L0,6 Z" fill="#0E7490" />
                            </marker>
                        </defs>
                    </svg>
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Architecture section
   ------------------------------------------------------------------------- */

const FLOW_NODES = [
    { label: 'React Client', border: '#3D5AFE33', bg: '#3D5AFE0F' },
    { label: 'Laravel REST API', border: '#7C3AED33', bg: '#7C3AED0F' },
    { label: 'Redis', border: '#0E749033', bg: '#0E74900F' },
    { label: 'Laravel Reverb', border: '#9333EA33', bg: '#9333EA0F' },
    { label: 'WebSocket Clients', border: '#E7E9F1', bg: '#F7F8FC' },
];

const LARAVEL_CORE = [
    { icon: 'fa-layer-group', color: '#3D5AFE', label: 'Queue' },
    { icon: 'fa-briefcase', color: '#7C3AED', label: 'Jobs' },
    { icon: 'fa-clock', color: '#0E7490', label: 'Scheduler' },
    { icon: 'fa-bell', color: '#9333EA', label: 'Notifications' },
    { icon: 'fa-bolt', color: '#3D5AFE', label: 'Events' },
    { icon: 'fa-tower-broadcast', color: '#7C3AED', label: 'Broadcasting' },
];

function ArchitectureSection() {
    return (
        <section id="architecture" className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Engineered for Real-Time Systems</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        A pragmatic architecture built around a single job: get an event from one client to every other client, fast and
                        reliably.
                    </p>
                </Reveal>

                <Reveal className="mb-10 rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm sm:p-10">
                    <div className="flex flex-col items-center">
                        {FLOW_NODES.map((node, i) => (
                            <div key={node.label} className="flex w-full flex-col items-center">
                                <div
                                    className="w-full rounded-xl border py-3 text-center text-[13px] font-semibold text-[#10121B] sm:w-64"
                                    style={{ borderColor: node.border, backgroundColor: node.bg }}
                                >
                                    {node.label}
                                </div>
                                {i < FLOW_NODES.length - 1 && <div className="flow-line-v flow-line h-8 w-px bg-[#E7E9F1]" />}
                            </div>
                        ))}
                    </div>
                </Reveal>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Reveal className="rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm sm:p-8">
                        <h3 className="mb-5 flex items-center gap-2 text-[14px] font-semibold text-[#10121B]">
                            <i className="fa-brands fa-laravel text-[15px]" style={{ color: '#FF2D20' }} />
                            Laravel Core
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            {LARAVEL_CORE.map((item) => (
                                <div key={item.label} className="flex items-center gap-2 rounded-lg bg-[#F7F8FC] px-3 py-2.5 text-[12.5px] text-[#2B3145]">
                                    <i className={`fa-solid ${item.icon} text-[12px]`} style={{ color: item.color }} />
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    <div className="flex flex-col gap-6">
                        <Reveal className="flex items-center gap-4 rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#3D5AFE33] bg-[#3D5AFE14]">
                                <i className="fa-solid fa-database text-[16px] text-[#3D5AFE]" />
                            </div>
                            <div>
                                <h4 className="text-[13.5px] font-semibold text-[#10121B]">Database</h4>
                                <p className="text-[12.5px] text-[#5B6172]">MySQL</p>
                            </div>
                        </Reveal>
                        <Reveal className="flex items-center gap-4 rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#7C3AED33] bg-[#7C3AED14]">
                                <i className="fa-solid fa-box-archive text-[16px] text-[#7C3AED]" />
                            </div>
                            <div>
                                <h4 className="text-[13.5px] font-semibold text-[#10121B]">Storage</h4>
                                <p className="text-[12.5px] text-[#5B6172]">Amazon S3</p>
                            </div>
                        </Reveal>
                        <Reveal className="flex items-center gap-4 rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#0E749033] bg-[#0E749014]">
                                <i className="fa-solid fa-server text-[16px] text-[#0E7490]" />
                            </div>
                            <div>
                                <h4 className="text-[13.5px] font-semibold text-[#10121B]">Infrastructure</h4>
                                <p className="text-[12.5px] text-[#5B6172]">Docker &middot; AWS &middot; CI/CD</p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Technology stack
   ------------------------------------------------------------------------- */

const TECH_GROUPS = [
    { title: 'FRONTEND', color: '#3D5AFE', items: [{ icon: 'fa-brands fa-react', label: 'React' }, { icon: 'fa-solid fa-code', label: 'TypeScript' }, { icon: 'fa-solid fa-bolt', label: 'Vite' }] },
    { title: 'BACKEND', color: '#7C3AED', items: [{ icon: 'fa-brands fa-laravel', label: 'Laravel' }, { icon: 'fa-brands fa-php', label: 'PHP' }, { icon: 'fa-solid fa-plug', label: 'REST API' }] },
    { title: 'REAL-TIME', color: '#0E7490', items: [{ icon: 'fa-solid fa-tower-broadcast', label: 'Laravel Reverb' }, { icon: 'fa-solid fa-arrows-turn-to-dots', label: 'WebSockets' }, { icon: 'fa-solid fa-video', label: 'WebRTC' }] },
    { title: 'INFRASTRUCTURE', color: '#9333EA', items: [{ icon: 'fa-solid fa-layer-group', label: 'Redis' }, { icon: 'fa-solid fa-database', label: 'MySQL' }, { icon: 'fa-brands fa-docker', label: 'Docker' }, { icon: 'fa-brands fa-aws', label: 'AWS' }] },
    { title: 'ENGINEERING', color: '#3D5AFE', items: [{ icon: 'fa-solid fa-vial', label: 'Pest' }, { icon: 'fa-solid fa-flask-vial', label: 'PHPUnit' }, { icon: 'fa-solid fa-magnifying-glass-chart', label: 'Larastan' }, { icon: 'fa-brands fa-github', label: 'GitHub Actions' }] },
];

function TechnologySection() {
    return (
        <section id="technology" className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">The Stack Underneath</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">Chosen for the specific problem each layer solves — not for novelty.</p>
                </Reveal>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {TECH_GROUPS.map((group, i) => (
                        <Reveal key={group.title} className={i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''} delay={i * 50}>
                            <div className="h-full rounded-2xl border border-[#E7E9F1] bg-white p-6 shadow-sm">
                                <h3 className="mb-4 text-[12px] font-semibold tracking-wide" style={{ color: group.color }}>
                                    {group.title}
                                </h3>
                                <ul className="space-y-3 text-[13.5px] text-[#2B3145]">
                                    {group.items.map((item) => (
                                        <li key={item.label} className="flex items-center gap-2.5">
                                            <i className={`${item.icon} w-4`} />
                                            {item.label}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Enterprise features checklist
   ------------------------------------------------------------------------- */

const ENTERPRISE_ITEMS = [
    'Authentication & Authorization',
    'Role-Based Access Control',
    'API Rate Limiting',
    'Redis Caching',
    'Queue Workers',
    'Scheduled Jobs',
    'Cron Automation',
    'Database Transactions',
    'Audit Logging',
    'API Documentation',
    'Automated Testing',
    'CI/CD',
    'Monitoring',
    'Error Handling',
];

function EnterpriseSection() {
    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Built With Production Engineering in Mind</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">
                        The parts of a real system that don't show up in a demo, but decide whether it survives production.
                    </p>
                </Reveal>

                <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {ENTERPRISE_ITEMS.map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-xl border border-[#E7E9F1] bg-white px-4 py-3.5 shadow-sm">
                            <i className="fa-solid fa-circle-check text-[14px] text-emerald-600" />
                            <span className="text-[13px] text-[#2B3145]">{item}</span>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   How it works
   ------------------------------------------------------------------------- */

const WORKFLOW_STEPS = [
    { title: 'Create Workspace', desc: 'Set up a workspace for your team or company.' },
    { title: 'Create Room', desc: 'Spin up a room scoped to a project or feature.' },
    { title: 'Invite Team', desc: 'Bring in collaborators with the right role.' },
    { title: 'Start Meeting', desc: 'Jump on video the moment discussion is needed.' },
    { title: 'Collaborate', desc: 'Whiteboard the approach together in real time.' },
    { title: 'Write Code', desc: 'Pair on the implementation in a shared editor.' },
    { title: 'Solve DSA', desc: 'Sharpen fundamentals with the built-in lab.' },
    { title: 'Track Tasks', desc: 'Move work through the board as it lands.' },
    { title: 'Analyze Progress', desc: 'See velocity and activity across the team.' },
];

function HowItWorksSection() {
    return (
        <section id="roadmap" className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-4xl px-5 sm:px-8">
                <Reveal className="mx-auto mb-14 max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">How It Works</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">From an empty workspace to a shipped feature, in one continuous flow.</p>
                </Reveal>

                <Reveal className="relative pl-10 sm:pl-14">
                    <div className="absolute bottom-2 left-[15px] top-2 w-px bg-[#E7E9F1] sm:left-[19px]" />
                    <div className="flex flex-col gap-9">
                        {WORKFLOW_STEPS.map((step, i) => (
                            <div key={step.title} className="relative flex items-start gap-4">
                                <span className="absolute -left-10 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#3D5AFE] to-[#7C3AED] text-[12px] font-bold text-white sm:-left-14">
                                    {i + 1}
                                </span>
                                <div>
                                    <h4 className="text-[14.5px] font-semibold text-[#10121B]">{step.title}</h4>
                                    <p className="mt-1 text-[13px] text-[#5B6172]">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Stats
   ------------------------------------------------------------------------- */

const STATS = [
    { value: '10K+', label: 'Concurrent Users Target' },
    { value: '50+', label: 'Real-Time Events' },
    { value: '99.9%', label: 'Availability Goal' },
    { value: '<100ms', label: 'Target Event Latency' },
];

function StatsSection() {
    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-4 text-center">
                    <span className="rounded-full border border-[#E7E9F1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#5B6172] shadow-sm">
                        Architecture targets, not measured production metrics
                    </span>
                </Reveal>
                <Reveal className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {STATS.map((stat) => (
                        <div key={stat.label} className="rounded-2xl border border-[#E7E9F1] bg-white px-4 py-8 text-center shadow-sm">
                            <div className="bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] bg-clip-text font-mono text-3xl font-extrabold text-transparent sm:text-4xl">
                                {stat.value}
                            </div>
                            <p className="mt-2 text-[12.5px] text-[#5B6172]">{stat.label}</p>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Security
   ------------------------------------------------------------------------- */

const SECURITY_ITEMS = [
    { icon: 'fa-key', color: '#3D5AFE', label: 'Authentication' },
    { icon: 'fa-user-lock', color: '#7C3AED', label: 'Authorization' },
    { icon: 'fa-shield-halved', color: '#0E7490', label: 'CSRF Protection' },
    { icon: 'fa-gauge-high', color: '#9333EA', label: 'Rate Limiting' },
    { icon: 'fa-check-double', color: '#3D5AFE', label: 'Input Validation' },
    { icon: 'fa-file-shield', color: '#7C3AED', label: 'Secure File Handling' },
    { icon: 'fa-lock', color: '#0E7490', label: 'API Permissions' },
    { icon: 'fa-list-check', color: '#9333EA', label: 'Audit Trails' },
];

function SecuritySection() {
    return (
        <section className="relative border-t border-[#E7E9F1] py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mb-14 max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-[#10121B] sm:text-4xl">Designed With Security in Mind</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#5B6172]">Security is treated as a design constraint from the first request, not a layer added afterward.</p>
                </Reveal>

                <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SECURITY_ITEMS.map((item) => (
                        <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-[#E7E9F1] bg-white p-5 shadow-sm">
                            <i className={`fa-solid ${item.icon} text-[15px]`} style={{ color: item.color }} />
                            <span className="text-[13px] text-[#2B3145]">{item.label}</span>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Final CTA + Footer
   ------------------------------------------------------------------------- */

function FinalCta() {
    return (
        <section className="relative overflow-hidden border-t border-[#E7E9F1] py-24 sm:py-32">
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
                style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.25), transparent 70%)' }}
            />
            <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
                <h2 className="bg-gradient-to-r from-[#10121B] to-[#3D5AFE] bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl">
                    Build Something That Moves in Real Time.
                </h2>
                <p className="mt-6 text-[15px] leading-relaxed text-[#5B6172] sm:text-[16px]">
                    Explore NEXORA and see how modern Laravel and React systems can work together.
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href="#platform"
                        onClick={(e) => {
                            scrollToId(e, '#platform');
                            addRipple(e);
                        }}
                        className="ripple relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(61,90,254,0.55)] transition hover:brightness-105 sm:w-auto"
                    >
                        Explore Platform
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        onClick={addRipple}
                        className="ripple relative w-full overflow-hidden rounded-lg border border-[#E7E9F1] bg-white px-7 py-3.5 text-[14.5px] font-semibold text-[#2B3145] transition hover:border-[#C7CCDC] hover:bg-[#F7F8FC] sm:w-auto"
                    >
                        <i className="fa-brands fa-github mr-2" />
                        View on GitHub
                    </a>
                </div>
            </Reveal>
        </section>
    );
}

/* ---------------------------------------------------------------------------
   Page-level styles (kept local to this component)
   ------------------------------------------------------------------------- */

function PageStyles() {
    return (
        <style>{`
            html { scroll-behavior: smooth; }
            body { background: #FFFFFF; }

            @media (prefers-reduced-motion: reduce) {
                * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
            }

            a:focus-visible, button:focus-visible, input:focus-visible, [tabindex]:focus-visible {
                outline: 2px solid #0E7490;
                outline-offset: 3px;
                border-radius: 4px;
            }

            .pulse-dot { position: relative; }
            .pulse-dot::after {
                content: ''; position: absolute; inset: -4px; border-radius: 999px;
                border: 1px solid #34D399; opacity: .6;
                animation: pulseRing 2.2s ease-out infinite;
            }
            @keyframes pulseRing { 0% { transform: scale(0.6); opacity: .7; } 100% { transform: scale(2.1); opacity: 0; } }

            .caret { display: inline-block; width: 2px; height: 1em; background: currentColor; vertical-align: -0.15em; animation: blink 1s steps(1) infinite; }
            @keyframes blink { 50% { opacity: 0; } }

            .typing-dot { animation: typingBounce 1.2s infinite ease-in-out; }
            .typing-dot:nth-child(2) { animation-delay: .15s; }
            .typing-dot:nth-child(3) { animation-delay: .3s; }
            @keyframes typingBounce { 0%, 60%, 100% { transform: translateY(0); opacity: .5; } 30% { transform: translateY(-3px); opacity: 1; } }

            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

            .flow-line { position: relative; overflow: hidden; }
            .flow-line-v::before {
                content: ''; position: absolute; left: 0; top: -40%; width: 100%; height: 40%;
                background: linear-gradient(180deg, transparent, rgba(6,182,212,0.9), transparent);
                animation: flowMoveV 2.6s linear infinite;
            }
            @keyframes flowMoveV { 0% { top: -40%; } 100% { top: 100%; } }

            .card-lift { transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s ease, border-color .35s ease; }
            .card-lift:hover { transform: translateY(-4px); border-color: #C7CCDC; box-shadow: 0 20px 45px -22px rgba(15,23,42,0.18); }

            .ripple { position: relative; overflow: hidden; }
            .ripple-el {
                position: absolute; border-radius: 999px; transform: scale(0);
                background: rgba(255,255,255,0.45);
                animation: rippleAnim .6s ease-out;
                pointer-events: none;
            }
            @keyframes rippleAnim { to { transform: scale(3.2); opacity: 0; } }
        `}</style>
    );
}

/* ---------------------------------------------------------------------------
   Page
   ------------------------------------------------------------------------- */

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Real-Time Collaborative Engineering Platform">
                <meta
                    name="description"
                    content="NEXORA is a real-time collaborative engineering platform for communication, video, whiteboarding, code editing, DSA practice and task management."
                />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
                    integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                />
            </Head>

            <PageStyles />

            <MainLayout isAuthed={!!auth?.user}>
                <Hero />
                <RealtimeSection />
                <PlatformFeatures />
                <CodeEditorSection />
                <DsaLab />
                <BlackboardSection />
                <ArchitectureSection />
                <TechnologySection />
                <EnterpriseSection />
                <HowItWorksSection />
                <StatsSection />
                <SecuritySection />
                <FinalCta />
            </MainLayout>
        </>
    );
}
