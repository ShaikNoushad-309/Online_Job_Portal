import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
    <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="h-7 w-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xs">JP</span>
                    </div>
                    <span className="font-semibold text-gray-800">JobPortal</span>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-500">
                    <Link to="/" className="hover:text-gray-900 transition-colors">Browse Jobs</Link>
                    <Link to="/register" className="hover:text-gray-900 transition-colors">Sign Up</Link>
                    <a href="mailto:support@jobportal.com" className="hover:text-gray-900 transition-colors">
                        Contact
                    </a>
                </div>
                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} JobPortal. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;