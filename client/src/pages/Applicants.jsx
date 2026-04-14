import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import * as applicationService from "../services/applicationService";
import * as jobService from "../services/jobService";
import ApplicantsList from "../components/Employer/ApplicantsList";
import Loader from "../components/Common/Loader";
import Pagination from "../components/Common/Pagination";
import toast from "react-hot-toast";

const STATUS_FILTERS = ["all", "pending", "reviewed", "shortlisted", "hired", "rejected"];

const Applicants = () => {
    const { jobId } = useParams();
    const [job,          setJob]          = useState(null);
    const [applications, setApplications] = useState([]);
    const [pagination,   setPagination]   = useState({});
    const [loading,      setLoading]      = useState(true);
    const [page,         setPage]         = useState(1);
    const [statusFilter, setStatusFilter] = useState("all");

    const fetchData = async (p = 1, status = statusFilter) => {
        setLoading(true);
        try {
            const params = { page: p, limit: 10 };
            if (status !== "all") params.status = status;
            const [jobData, appData] = await Promise.all([
                jobService.getJobById(jobId),
                applicationService.getJobApplications(jobId, params),
            ]);
            setJob(jobData);
            setApplications(appData.applications);
            setPagination({ total: appData.total, totalPages: appData.totalPages, page: p });
        } catch (_) {
            toast.error("Failed to load applicants");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(1, statusFilter); }, [statusFilter]);

    const handleStatusChange = async (appId, status) => {
        try {
            await applicationService.updateApplicationStatus(appId, status);
            toast.success(`Status updated to ${status}`);
            fetchData(page, statusFilter);
        } catch (err) {
            toast.error(err.response?.data?.message || "Update failed");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center gap-3 mb-1 ">
                <Link to="/employer/dashboard" className="text-sm text-indigo-600 hover:underline flex gap-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="size-4">
                        <path fillRule="evenodd" d="M12.5 9.75A2.75 2.75 0 0 0 9.75 7H4.56l2.22 2.22a.75.75 0 1 1-1.06 1.06l-3.5-3.5a.75.75 0 0 1 0-1.06l3.5-3.5a.75.75 0 0 1 1.06 1.06L4.56 5.5h5.19a4.25 4.25 0 0 1 0 8.5h-1a.75.75 0 0 1 0-1.5h1a2.75 2.75 0 0 0 2.75-2.75Z" clipRule="evenodd" />
                    </svg>
                    Dashboard
                </Link>
            </div>

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Applicants – {job?.title || "…"}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    {pagination.total ?? 0} total applicant{pagination.total !== 1 ? "s" : ""}
                </p>
            </div>

            {/* Status filter */}
            <div className="flex flex-wrap gap-2 mb-6">
                {STATUS_FILTERS.map((s) => (
                    <button key={s} onClick={() => setStatusFilter(s)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors capitalize
              ${statusFilter === s
                                ? "bg-indigo-600 text-white"
                                : "bg-white border border-gray-300 text-gray-600 hover:border-indigo-400"}`}>
                        {s}
                    </button>
                ))}
            </div>

            <div className="card">
                <ApplicantsList
                    applications={applications}
                    onStatusChange={handleStatusChange}
                />
                <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={(p) => { setPage(p); fetchData(p, statusFilter); }}
                />
            </div>
        </div>
    );
};

export default Applicants;