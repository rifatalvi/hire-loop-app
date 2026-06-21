export function ErrorBadge({ message }) {
    if (!message) return null;
    return (
        <div className="p-3.5 text-xs font-medium rounded-xl bg-red-100/60 dark:bg-red-950/50 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900">
            <span className="font-semibold">Error:</span> {message}
        </div>
    );
}

export function SuccessBadge({ message }) {
    if (!message) return null;
    return (
        <div className="p-3.5 text-xs font-medium rounded-xl bg-emerald-100/60 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            <span className="font-semibold">Success:</span> {message}
        </div>
    );
}
