import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import  useAuth  from "./context/AuthContext.jsx";
import {BrowserRouter as Router} from "react-router-dom";

import Navbar  from "./components/Layout/Navbar";
import Footer  from "./components/Layout/Footer";

import Home                from "./pages/Home";
import Login               from "./pages/Login";
import Register            from "./pages/Register";
import Dashboard           from "./pages/Dashboard";
import JobSeekerDashboard  from "./pages/JobSeekerDashboard";
import EmployerDashboard   from "./pages/EmployerDashboard";
import JobDetails          from "./pages/JobDetails";
import CreateJob           from "./pages/CreateJob";
import EditJob             from "./pages/EditJob";
import Applications        from "./pages/Applications";
import Applicants          from "./pages/Applicants";

// ── Layout wrapper ──────────────────────────────────────────────
const Layout = () => (
    <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">
            <Outlet />
        </main>
        <Footer />
    </div>
);

// ── Guards ───────────────────────────────────────────────────────
const PrivateRoute = ({ children }) => {
    const { user } = useAuth();
    return user ? children : <Navigate to="/login" replace />;
};

const RoleRoute = ({ role, children }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (user.role !== role) return <Navigate to="/dashboard" replace />;
    return children;
};

const GuestRoute = ({ children }) => {
    const { user } = useAuth();
    return !user ? children : <Navigate to="/dashboard" replace />;
};

// ── Routes ───────────────────────────────────────────────────────
const AppRoutes = () => (
    <Router>
    <Routes>
        <Route element={<Layout />}>
            {/* Public */}
            Public routes
            <Route index element={<Home />} />
            <Route path="jobs/:id" element={<JobDetails />} />

            {/* Guest only */}
            <Route path="login"    element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />

            {/* Protected */}
            <Route path="dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />

            <Route
                path="jobseeker/dashboard"
                element={<RoleRoute role="jobseeker"><JobSeekerDashboard /></RoleRoute>}
            />
            <Route
                path="jobseeker/applications"
                element={<RoleRoute role="jobseeker"><Applications /></RoleRoute>}
            />

            <Route
                path="employer/dashboard"
                element={<RoleRoute role="employer"><EmployerDashboard /></RoleRoute>}
            />
            <Route
                path="employer/jobs/create"
                element={<RoleRoute role="employer"><CreateJob /></RoleRoute>}
            />
            <Route
                path="employer/jobs/:id/edit"
                element={<RoleRoute role="employer"><EditJob /></RoleRoute>}
            />
            <Route
                path="employer/jobs/:jobId/applicants"
                element={<RoleRoute role="employer"><Applicants /></RoleRoute>}
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
    </Routes>
    </Router>
);

export default AppRoutes;