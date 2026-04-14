import React from "react";

const roles = [
    {
        value: "jobseeker",
        label: "Job Seeker",
        desc:  "Find and apply for jobs",
        icon:  "👤",
    },
    {
        value: "employer",
        label: "Employer",
        desc:  "Post jobs and hire talent",
        icon:  "🏢",
    },
];

const RoleSelector = ({ value, onChange }) => (
    <div className="grid grid-cols-2 gap-3">
        {roles.map((r) => (
            <button
                key={r.value}
                type="button"
                onClick={() => onChange(r.value)}
                className={`border-2 rounded-xl p-4 text-left transition-all ${
                    value === r.value
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-gray-200 hover:border-indigo-300"
                }`}
            >
                <div className="text-2xl mb-1">{r.icon}</div>
                <p className={`font-semibold text-sm ${value === r.value ? "text-indigo-700" : "text-gray-800"}`}>
                    {r.label}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
            </button>
        ))}
    </div>
);

export default RoleSelector;