import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../context/AuthContext.jsx";
import Loader from "../components/Common/Loader";

const Dashboard = () => {
    const { user, loading } = useAuth();
    if (loading) return <Loader fullScreen />;
    if (!user)   return <Navigate to="/login" replace />;
    if (user.role === "employer")  return <Navigate to="/employer/dashboard"  replace />;
    if (user.role === "jobseeker") return <Navigate to="/jobseeker/dashboard" replace />;
    return <Navigate to="/" replace />;
};

export default Dashboard;