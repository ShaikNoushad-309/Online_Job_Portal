// Date formatting
export const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
        year: "numeric", month: "short", day: "numeric",
    });
};

export const formatRelativeTime = (date) => {
    if (!date) return "";
    const diff = Date.now() - new Date(date).getTime();
    const mins  = Math.floor(diff / 60000);
    const hrs   = Math.floor(diff / 3600000);
    const days  = Math.floor(diff / 86400000);
    if (mins  < 60)  return `${mins}m ago`;
    if (hrs   < 24)  return `${hrs}h ago`;
    if (days  < 30)  return `${days}d ago`;
    return formatDate(date);
};

export const formatDateInput = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
};

// Currency / salary
export const formatSalary = (min, max, currency = "INR") => {
    const fmt = (n) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency", currency, maximumFractionDigits: 0,
        }).format(n);
    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min)        return `From ${fmt(min)}`;
    if (max)        return `Up to ${fmt(max)}`;
    return "Not disclosed";
};

// Capitalise first letter
export const capitalise = (str = "") =>
    str.charAt(0).toUpperCase() + str.slice(1);

// Status badge colour
export const statusColor = (status) => {
    const map = {
        pending:     "bg-yellow-100 text-yellow-800",
        reviewed:    "bg-blue-100 text-blue-800",
        shortlisted: "bg-indigo-100 text-indigo-800",
        hired:       "bg-green-100 text-green-800",
        rejected:    "bg-red-100 text-red-800",
        open:        "bg-emerald-100 text-emerald-800",
        closed:      "bg-gray-100 text-gray-600",
        draft:       "bg-orange-100 text-orange-700",
    };
    return map[status] || "bg-gray-100 text-gray-600";
};

// Truncate text
export const truncate = (str = "", len = 120) =>
    str.length > len ? str.slice(0, len) + "…" : str;