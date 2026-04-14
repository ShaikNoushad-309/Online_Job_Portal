import React from "react";
import { NavLink } from "react-router-dom";
import  useAuth  from "../../context/AuthContext.jsx";
import {
    Squares2X2Icon as LayoutDashboardIcon,
    MagnifyingGlassIcon as SearchIcon,
    DocumentTextIcon as FileTextIcon,
    PlusIcon
} from '@heroicons/react/24/outline';

// const jobSeekerLinks = [
//     { to: "/jobseeker/dashboard",     label: "Dashboard",     icon: "⊞" },
//     { to: "/",                        label: "Browse Jobs",   icon: "🔍" },
//     { to: "/jobseeker/applications",  label: "My Applications", icon: "📄" },
// ];
//
// const employerLinks = [
//     { to: "/employer/dashboard",      label: "Dashboard",     icon: "⊞" },
//     { to: "/employer/jobs/create",    label: "Post a Job",    icon: "+" },
// ];

const jobSeekerLinks = [
    { to: "/jobseeker/dashboard",     label: "Dashboard",     icon: <LayoutDashboardIcon className="w-5 h-5" /> },
    { to: "/",                        label: "Browse Jobs",   icon: <SearchIcon className="w-5 h-5" /> },
    { to: "/jobseeker/applications",  label: "My Applications", icon: <FileTextIcon className="w-5 h-5" /> },
];

const employerLinks = [
    { to: "/employer/dashboard",      label: "Dashboard",     icon: <LayoutDashboardIcon className="w-5 h-5" /> },
    { to: "/employer/jobs/create",    label: "Post a Job",    icon: <PlusIcon className="w-5 h-5" /> },
];

const Sidebar = () => {
    const { user } = useAuth();
    const links = user?.role === "employer" ? employerLinks : jobSeekerLinks;

    return (
        <aside className="w-56 bg-white border-r border-gray-200 min-h-full hidden lg:block">
            <nav className="p-4 space-y-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
                    Menu
                </p>
                {links.map(({ to, label, icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to !== "/"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                isActive
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                            }`
                        }
                    >
                        <span className="text-base">{icon}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;