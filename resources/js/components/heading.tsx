export default function Heading({ title, description }: { title: string; description?: string }) {
    return (
        <div className="mb-6 space-y-0.5">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
            {description && <p className="text-sm text-slate-500 dark:text-white/45">{description}</p>}
        </div>
    );
}
