import type { ReactNode } from 'react';
import Header from './header';
import Footer from './footer';

interface MainLayoutProps {
    children: ReactNode;
    isAuthed?: boolean;
}

export default function MainLayout({
    children,
    isAuthed = false,
}: MainLayoutProps) {
    return (
        <div
            className="min-h-screen bg-white font-sans text-[#10121B] antialiased"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
            <Header isAuthed={isAuthed} />

            <main>{children}</main>

            <Footer />
        </div>
    );
}