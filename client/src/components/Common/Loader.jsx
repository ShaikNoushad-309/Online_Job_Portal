import React from "react";

const Loader = ({ fullScreen = false, size = "md", text = "Loading..." }) => {
    const sizes = { sm: "h-5 w-5", md: "h-8 w-8", lg: "h-12 w-12" };

    const spinner = (
        <div className="flex flex-col items-center gap-3">
            <div
                className={`${sizes[size]} border-4 border-indigo-200 border-t-indigo-600
                    rounded-full animate-spin`}
            />
            {text && <p className="text-sm text-gray-500">{text}</p>}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
                {spinner}
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center py-16">{spinner}</div>
    );
};

export default Loader;