import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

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

function scrollToId(
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    onDone?: () => void,
) {
    e.preventDefault();

    const target = document.querySelector(id);

    if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    onDone?.();
}

const NAV_LINKS = [
    { label: 'Platform', href: '#platform' },
    { label: 'Features', href: '#features' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Technology', href: '#technology' },
    { label: 'Roadmap', href: '#roadmap' },
];

export default function Header({ isAuthed }: { isAuthed: boolean }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-[#E7E9F1] bg-white/80 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
                }`}
        >
            <nav className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="flex h-20 items-center justify-between">
                    <a
                        href="/"
                        className="flex items-center gap-3"
                    >
                        <img
                            src="/assets/img/logo-2.png"
                            alt="NEXORA"
                            className="h-20 w-auto object-contain"
                        />
                    </a>

                    <div className="hidden items-center gap-8 lg:flex">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => scrollToId(e, link.href)}
                                className="text-[13.5px] font-medium text-[#4B5165] transition-colors hover:text-[#10121B]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="hidden items-center gap-2.5 lg:flex">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[#4B5165] transition-colors hover:bg-[#F1F3F9] hover:text-[#10121B]"
                        >
                            <i className="fa-brands fa-github text-[15px]" /> GitHub
                        </a>
                        {isAuthed ? (
                            <Link
                                href="/dashboard"
                                className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[#4B5165] transition-colors hover:bg-[#F1F3F9] hover:text-[#10121B]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[#4B5165] transition-colors hover:bg-[#F1F3F9] hover:text-[#10121B]"
                            >
                                Sign In
                            </Link>
                        )}
                        <Link
                            href={isAuthed ? '/dashboard' : '/register'}
                            onClick={addRipple}
                            className="ripple relative overflow-hidden rounded-lg bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_10px_25px_-10px_rgba(61,90,254,0.55)] transition hover:brightness-105"
                        >
                            Get Started
                        </Link>
                    </div>

                    <button
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((v) => !v)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E9F1] text-[#4B5165] lg:hidden"
                    >
                        <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} text-[15px]`} />
                    </button>
                </div>

                <div
                    className="overflow-hidden transition-[max-height,opacity] duration-300 ease-out lg:hidden"
                    style={{ maxHeight: menuOpen ? 420 : 0, opacity: menuOpen ? 1 : 0 }}
                >
                    <div className="mt-1 flex flex-col gap-1 border-t border-[#E7E9F1] pb-5 pt-2">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => scrollToId(e, link.href, () => setMenuOpen(false))}
                                className="px-2 py-2.5 text-[14px] font-medium text-[#2B3145]"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="mt-2 flex items-center gap-2 border-t border-[#E7E9F1] pt-3">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 rounded-lg border border-[#E7E9F1] py-2.5 text-center text-[13.5px] font-medium text-[#2B3145]"
                            >
                                <i className="fa-brands fa-github mr-1.5" />
                                GitHub
                            </a>
                            <Link
                                href={isAuthed ? '/dashboard' : '/register'}
                                onClick={() => setMenuOpen(false)}
                                className="flex-1 rounded-lg bg-gradient-to-r from-[#3D5AFE] to-[#7C3AED] py-2.5 text-center text-[13.5px] font-semibold text-white"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
