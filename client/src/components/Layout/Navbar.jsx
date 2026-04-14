import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../context/AuthContext.jsx";
import toast from "react-hot-toast";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        toast.success("Logged out");
        navigate("/login");
    };

    const dashLink =
        user?.role === "employer" ? "/employer/dashboard" : "/jobseeker/dashboard";

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">JP</span>
                        </div>
                        <span className="font-bold text-gray-900 text-lg">JobPortal</span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors ${
                                    isActive ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"
                                }`
                            }
                        >
                            Browse Jobs
                        </NavLink>

                        {user ? (
                            <>
                                <NavLink
                                    to={dashLink}
                                    className={({ isActive }) =>
                                        `text-sm font-medium transition-colors ${
                                            isActive ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"
                                        }`
                                    }
                                >
                                    Dashboard
                                </NavLink>

                                {user.role === "employer" && (
                                    <Link to="/employer/jobs/create" className="btn-primary text-xs px-3 py-1.5">
                                        + Post Job
                                    </Link>
                                )}

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
                                            alt={user.name}
                                            className="h-8 w-8 rounded-full object-cover"
                                        />
                                        <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                    </div>
                                    <button onClick={handleLogout} className="cursor-pointer btn-secondary text-xs px-3 py-1.5">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login"    className="btn-secondary text-xs px-3 py-1.5">Login</Link>
                                <Link to="/register" className="btn-primary  text-xs px-3 py-1.5">Sign Up</Link>
                            </div>
                        )}
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-900"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span className="sr-only">Menu</span>
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white px-4 pb-4 space-y-3 pt-3">
                    <Link to="/" className="block text-sm text-gray-700 py-1" onClick={() => setMenuOpen(false)}>
                        Browse Jobs
                    </Link>
                    {user ? (
                        <>
                            <Link to={dashLink} className="block text-sm text-gray-700 py-1" onClick={() => setMenuOpen(false)}>
                                Dashboard
                            </Link>
                            <button onClick={() => { handleLogout(); setMenuOpen(false); }}
                                    className="block text-sm text-red-600 py-1">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login"    className="block text-sm text-gray-700 py-1" onClick={() => setMenuOpen(false)}>Login</Link>
                            <Link to="/register" className="block text-sm text-indigo-600 py-1 font-medium" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;