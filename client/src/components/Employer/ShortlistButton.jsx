import React, { useState } from "react";

const STATUS_ACTIONS = [
    { next: "reviewed",    label: "Mark Reviewed",  cls: "bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200"   },
    { next: "shortlisted", label: "Shortlist",       cls: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200" },
    { next: "hired",       label: "Hire",            cls: "bg-green-50 text-green-700 hover:bg-green-100 border-green-200"   },
    { next: "rejected",    label: "Reject",          cls: "bg-red-50 text-red-700 hover:bg-red-100 border-red-200"       },
];

const ShortlistButton = ({ currentStatus, onStatusChange }) => {
    const [loading, setLoading] = useState(false);

    const available = STATUS_ACTIONS.filter(
        (a) => a.next !== currentStatus && !["hired", "rejected"].includes(currentStatus)
    );

    if (!available.length) return null;

    const handleClick = async (nextStatus) => {
        setLoading(true);
        try {
            await onStatusChange(nextStatus);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-wrap gap-1">
            {available.map(({ next, label, cls }) => (
                <button
                    key={next}
                    onClick={() => handleClick(next)}
                    disabled={loading}
                    className={`text-xs px-2 py-1 rounded-md border font-medium transition-colors
                      disabled:opacity-50 ${cls}`}
                >
                    {loading ? "…" : label}
                </button>
            ))}
        </div>
    );
};

export default ShortlistButton;