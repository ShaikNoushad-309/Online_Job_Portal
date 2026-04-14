import React, { useEffect, useState } from "react";
import * as applicationService from "../services/applicationService";
import AppliedJobsList from "../components/JobSeeker/AppliedJobsList";
import Loader from "../components/Common/Loader";
import Pagination from "../components/Common/Pagination";
import toast from "react-hot-toast";

const STATUS_FILTERS = ["all", "pending", "reviewed", "shortlisted", "hired", "rejected"];

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [pagination,   setPagination]   = useState({});
    const [loading,      setLoading]      = useState(true);
    const [page,         setPage]         = useState(1);
    const [statusFilter, setStatusFilter] = useState("all");

    const fetchApplications = async (p = 1, status = statusFilter) => {
        setLoading(true);
        try {
            const params = { page: p, limit: 10 };
            if (status !== "all") params.status = status;
            const data = await applicationService.getMyApplications(params);
            setApplications(data.applications);
            setPagination({ total: data.total, totalPages: data.totalPages, page: p });
        } catch (_) {
            toast.error("Failed to load applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchApplications(1, statusFilter); }, [statusFilter]);

    const handleWithdraw = async (id) => {
        if (!window.confirm("Withdraw this application?")) return;
        try {
            await applicationService.withdrawApplication(id);
            toast.success("Application withdrawn");
            await fetchApplications(page);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to withdraw");
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
                <p className="text-sm text-gray-500 mt-1">Track all your job applications</p>
            </div>

            {/* Status filter tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
                {STATUS_FILTERS.map((s) => (
                    <button key={s} onClick={() => setStatusFilter(s)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors capitalize
              ${statusFilter === s
                                ? "bg-indigo-600 text-white shadow-sm"
                                : "bg-white border border-gray-300 text-gray-600 hover:border-indigo-400"}`}>
                        {s}
                    </button>
                ))}
            </div>

            {loading ? (
                <Loader />
            ) : (
                <div className="card">
                    <AppliedJobsList applications={applications} onWithdraw={handleWithdraw} />
                    <Pagination
                        currentPage={pagination.page}
                        totalPages={pagination.totalPages}
                        onPageChange={(p) => { setPage(p); fetchApplications(p); }}
                    />
                </div>
            )}
        </div>
    );
};

export default Applications;