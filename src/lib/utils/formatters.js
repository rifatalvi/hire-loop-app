/**
 * Format a numeric salary amount into a compact string (e.g. "160000" -> "160k").
 */
export const formatSalary = (amount) => {
    if (!amount) return "0";
    const numericAmount = parseInt(amount, 10);
    return numericAmount >= 1000
        ? `${(numericAmount / 1000).toLocaleString()}k`
        : String(amount);
};

/**
 * Format an ISO date string into a long human-readable form.
 * e.g. "2026-07-21" -> "July 21, 2026"
 */
export const formatDateLong = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

/**
 * Format an ISO date string into a short human-readable form.
 * e.g. "2026-07-21" -> "Jul 21, 2026"
 */
export const formatDateShort = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });
};

/**
 * Format a date string into a relative time description.
 * e.g. "2 hours ago", "3 days ago", "1 week ago"
 */
export const formatRelativeTime = (dateString) => {
    const now = new Date();
    const pastDate = new Date(dateString);
    const diffInMs = now - pastDate;

    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    if (diffInHours < 24) {
        return diffInHours <= 1 ? "1 hour ago" : `${diffInHours} hours ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
        return diffInDays === 1 ? "1 day ago" : `${diffInDays} days ago`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    return diffInWeeks === 1 ? "1 week ago" : `${diffInWeeks} weeks ago`;
};
