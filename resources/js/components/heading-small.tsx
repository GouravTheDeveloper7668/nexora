export default function HeadingSmall({ title, description }: { title: string; description?: string }) {
    return (
        <header className="mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
            {description && <p className="mt-0.5 text-sm text-slate-500 dark:text-white/45">{description}</p>}
        </header>
    );
}
