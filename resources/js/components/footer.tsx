import { useCallback } from 'react';

function scrollToId(
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
) {
    e.preventDefault();

    const target = document.querySelector(id);

    if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
}

export default function Footer() {
    return (
        <footer className="relative border-t border-[#E7E9F1] py-14">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col justify-between gap-10 lg:flex-row">
                    <div className="max-w-xs">
                        <div className="mb-3 flex items-center gap-2.5">
                            <a
                                href="/"
                                className="flex items-center gap-3"
                            >
                                <img
                                    src="/assets/img/logo-2.png"
                                    alt="NEXORA"
                                    className="h-15 w-auto object-contain"
                                />
                            </a>
                        </div>
                        <p className="text-[13px] leading-relaxed text-[#5B6172]">Real-Time Collaborative Engineering Platform.</p>
                    </div>

                    <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-4">
                        <div>
                            <h5 className="mb-3 text-[11.5px] font-semibold text-[#9096A8]">Product</h5>
                            <ul className="space-y-2.5 text-[13px] text-[#4B5165]">
                                <li>
                                    <a href="#platform" onClick={(e) => scrollToId(e, '#platform')} className="transition-colors hover:text-[#10121B]">
                                        Platform
                                    </a>
                                </li>
                                <li>
                                    <a href="#features" onClick={(e) => scrollToId(e, '#features')} className="transition-colors hover:text-[#10121B]">
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a href="#architecture" onClick={(e) => scrollToId(e, '#architecture')} className="transition-colors hover:text-[#10121B]">
                                        Architecture
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="mb-3 text-[11.5px] font-semibold text-[#9096A8]">Engineering</h5>
                            <ul className="space-y-2.5 text-[13px] text-[#4B5165]">
                                <li>
                                    <a href="#technology" onClick={(e) => scrollToId(e, '#technology')} className="transition-colors hover:text-[#10121B]">
                                        Technology
                                    </a>
                                </li>
                                <li>
                                    <a href="#roadmap" onClick={(e) => scrollToId(e, '#roadmap')} className="transition-colors hover:text-[#10121B]">
                                        Roadmap
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="mb-3 text-[11.5px] font-semibold text-[#9096A8]">Resources</h5>
                            <ul className="space-y-2.5 text-[13px] text-[#4B5165]">
                                <li>
                                    <a href="https://github.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-[#10121B]">
                                        GitHub
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="transition-colors hover:text-[#10121B]">
                                        Documentation
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E7E9F1] pt-6 sm:flex-row">
                    <p className="text-[12px] text-[#9096A8]">&copy; 2026 NEXORA. Built with Laravel + React.</p>
                    <div className="flex items-center gap-4 text-[#B3B8C6]">
                        <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-[#10121B]">
                            <i className="fa-brands fa-github" />
                        </a>
                        <a href="#" aria-label="X" className="transition-colors hover:text-[#10121B]">
                            <i className="fa-brands fa-x-twitter" />
                        </a>
                        <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-[#10121B]">
                            <i className="fa-brands fa-linkedin" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
