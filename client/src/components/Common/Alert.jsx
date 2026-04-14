import React from "react";

const variants = {
    success: {
        wrap:  "bg-green-50 border-green-300 text-green-800",
        icon:  "✓",
        iCls:  "bg-green-100 text-green-600",
    },
    error: {
        wrap:  "bg-red-50 border-red-300 text-red-800",
        icon:  "✕",
        iCls:  "bg-red-100 text-red-600",
    },
    warning: {
        wrap:  "bg-yellow-50 border-yellow-300 text-yellow-800",
        icon:  "!",
        iCls:  "bg-yellow-100 text-yellow-600",
    },
    info: {
        wrap:  "bg-blue-50 border-blue-300 text-blue-800",
        icon:  "i",
        iCls:  "bg-blue-100 text-blue-600",
    },
};

const Alert = ({ type = "info", message, onClose }) => {
    if (!message) return null;
    const v = variants[type] || variants.info;

    return (
        <div className={`flex items-start gap-3 border rounded-lg p-4 ${v.wrap}`} role="alert">
      <span className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center
                        text-xs font-bold ${v.iCls}`}>
        {v.icon}
      </span>
            <p className="flex-1 text-sm">{message}</p>
            {onClose && (
                <button
                    onClick={onClose}
                    className="flex-shrink-0 text-current opacity-60 hover:opacity-100 leading-none"
                >
                    ✕
                </button>
            )}
        </div>
    );
};

export default Alert;