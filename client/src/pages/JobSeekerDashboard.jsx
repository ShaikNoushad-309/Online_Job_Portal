import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import  useAuth  from "../context/AuthContext.jsx";
import * as applicationService from "../services/applicationService";
import Sidebar from "../components/Layout/Sidebar";
import ProfileForm from "../components/JobSeeker/ProfileForm";
import ResumeUpload from "../components/JobSeeker/ResumeUpload";
import AppliedJobsList from "../components/JobSeeker/AppliedJobsList";
import Loader from "../components/Common/Loader";
import Pagination from "../components/Common/Pagination";
import toast from "react-hot-toast";
import api from "../services/api";
import { FaFileAlt  } from "react-icons/fa";
import { HandRaisedIcon } from '@heroicons/react/24/outline';
import { DocumentTextIcon } from '@heroicons/react/24/outline';
import {
    ClockIcon,
    StarIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';

const TABS = ["Overview", "Applications", "Profile", "Resume"];

const StatCard = ({ label, value, icon }) => (
    <div className="card flex items-center gap-4">
        <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl">
            {icon}
        </div>
        <div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
        </div>
    </div>
);

const JobSeekerDashboard = () => {
    const { user } = useAuth();
    const [tab,          setTab]          = useState("Overview");
    const [applications, setApplications] = useState([]);
    const [pagination,   setPagination]   = useState({});
    const [profile,      setProfile]      = useState(null);
    const [loading,      setLoading]      = useState(true);
    const [page,         setPage]         = useState(1);

    const fetchData = async (p = 1) => {
        setLoading(true);
        try {
            const [appData, profData] = await Promise.all([
                applicationService.getMyApplications({ page: p, limit: 8 }),
                api.get("/users/profile"),
            ]);
            setApplications(appData.applications);
            setPagination({ total: appData.total, totalPages: appData.totalPages, page: p });
            setProfile(profData.data);
        } catch (_) {
            toast.error("Failed to load dashboard");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(page); }, [page]);

    const handleWithdraw = async (id) => {
        if (!window.confirm("Withdraw this application?")) return;
        try {
            await applicationService.withdrawApplication(id);
            toast.success("Application withdrawn");
            fetchData(page);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to withdraw");
        }
    };

    const stats = {
        total:      applications.length,
        pending:    applications.filter((a) => a.status === "pending").length,
        shortlisted:applications.filter((a) => a.status === "shortlisted").length,
        hired:      applications.filter((a) => a.status === "hired").length,
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex gap-6">
                <Sidebar />

                <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                                Welcome, {user?.name?.split(" ")[0]} <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-black">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                            </svg>

                                {/*Welcome, {user?.name?.split(" ")[0]} <HandRaisedIcon className="w-5 h-5 text-indigo-700 " />*/}
                            </h1>
                            <p className="text-sm text-gray-500">Manage your job search from here</p>
                        </div>
                        <Link to="/" className="btn-primary">Browse Jobs</Link>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-gray-200 mb-6">
                        <nav className="-mb-px flex gap-6">
                            {TABS.map((t) => (
                                <button key={t} onClick={() => setTab(t)}
                                        className={`cursor-pointer pb-3 text-sm font-medium border-b-2 transition-colors ${
                                            tab === t
                                                ? "border-indigo-600 text-indigo-600"
                                                : "border-transparent text-gray-500 hover:text-gray-700"
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {loading ? <Loader /> : (
                        <>
                            {tab === "Overview" && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {/*<StatCard label="Total Applied"  value={stats.total}       icon={<FaFileAlt  className="text-slate-500" />} />*/}
                                        <StatCard label="Total Applied"  value={stats.total}       icon={<DocumentTextIcon   className="w-6 h-6" />} />
                                        <StatCard label="Pending"        value={stats.pending}     icon={<ClockIcon className="w-6 h-6" />} />
                                        <StatCard label="Shortlisted"    value={stats.shortlisted} icon={<StarIcon className="w-6 h-6" />} />
                                        <StatCard label="Hired"          value={stats.hired}       icon={<CheckCircleIcon className="w-6 h-6" />} />
                                    </div>
                                    <div className="card">
                                        <h2 className="font-semibold text-gray-800 mb-4">Recent Applications</h2>
                                        <AppliedJobsList
                                            applications={applications.slice(0, 5)}
                                            onWithdraw={handleWithdraw}
                                        />
                                    </div>
                                </div>
                            )}

                            {tab === "Applications" && (
                                <div className="card">
                                    <h2 className="font-semibold text-gray-800 mb-4">All Applications</h2>
                                    <AppliedJobsList applications={applications} onWithdraw={handleWithdraw} />
                                    <Pagination
                                        currentPage={pagination.page}
                                        totalPages={pagination.totalPages}
                                        onPageChange={(p) => setPage(p)}
                                    />
                                </div>
                            )}

                            {tab === "Profile" && (
                                <div className="card">
                                    <h2 className="font-semibold text-gray-800 mb-4">Edit Profile</h2>
                                    <ProfileForm />
                                </div>
                            )}

                            {tab === "Resume" && (
                                <div className="card">
                                    <h2 className="font-semibold text-gray-800 mb-2">Upload Resume</h2>
                                    <p className="text-sm text-gray-500 mb-4">PDF or Word — max 5MB</p>
                                    <ResumeUpload
                                        currentResume={profile?.resume}
                                        onUploaded={() => fetchData(page)}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobSeekerDashboard;