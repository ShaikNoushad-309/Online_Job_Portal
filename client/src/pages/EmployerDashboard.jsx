import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import  useAuth  from "../context/AuthContext.jsx";
import * as jobService from "../services/jobService";
import Sidebar from "../components/Layout/Sidebar";
import Loader from "../components/Common/Loader";
import ProfileForm from "../components/JobSeeker/ProfileForm";
import { formatDate, statusColor, capitalise } from "../utils/formatters";
import toast from "react-hot-toast";
import {BriefcaseIcon} from "@heroicons/react/16/solid/index.js";
import {CheckCircleIcon, LockClosedIcon, UsersIcon} from "@heroicons/react/24/outline";
import { FiBriefcase } from 'react-icons/fi';

const TABS = ["Overview", "My Jobs", "Company Profile"];

const StatCard = ({ label, value, icon }) => (
    <div className="card flex items-center gap-4">
        <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl">{icon}</div>
        <div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
        </div>
    </div>
);

const EmployerDashboard = () => {
    const { user } = useAuth();
    const [tab,     setTab]     = useState("Overview");
    const [jobs,    setJobs]    = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const data = await jobService.getMyJobs({ limit: 50 });
            setJobs(data.jobs);
        } catch (_) {
            toast.error("Failed to load jobs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchJobs(); }, []);

    const handleToggle = async (id) => {
        try {
            const { job } = await jobService.toggleJobStatus(id);
            setJobs((prev) => prev.map((j) => (j._id === id ? job : j)));
            toast.success(`Job is now ${job.status}`);
        } catch (err) {
            toast.error("Failed to update status");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this job and all its applications?")) return;
        try {
            await jobService.deleteJob(id);
            setJobs((prev) => prev.filter((j) => j._id !== id));
            toast.success("Job deleted");
        } catch (err) {
            toast.error("Failed to delete job");
        }
    };

    const stats = {
        total:  jobs.length,
        open:   jobs.filter((j) => j.status === "open").length,
        closed: jobs.filter((j) => j.status === "closed").length,
        apps:   jobs.reduce((s, j) => s + (j.applicantsCount || 0), 0),
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex gap-6">
                <Sidebar />

                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Employer Dashboard</h1>
                            <p className="text-sm text-gray-500">{user?.name}</p>
                        </div>
                        <Link to="/employer/jobs/create" className="btn-primary">+ Post New Job</Link>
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
                                        }`}>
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
                                        {/*<StatCard label="Total Jobs"   value={stats.total}  icon="💼" />*/}
                                        {/*<StatCard label="Open Jobs"    value={stats.open}   icon="✅" />*/}
                                        {/*<StatCard label="Closed"       value={stats.closed} icon="🔒" />*/}
                                        {/*<StatCard label="Total Applicants" value={stats.apps} icon="👥" />*/}

                                        <StatCard label="Total Jobs" value={stats.total} icon={<BriefcaseIcon className="w-6 h-6" />} />
                                        <StatCard label="Open Jobs"    value={stats.open}   icon={<CheckCircleIcon className="w-6 h-6" />} />
                                        <StatCard label="Closed"       value={stats.closed} icon={<LockClosedIcon className="w-6 h-6" />} />
                                        <StatCard label="Total Applicants" value={stats.apps} icon={<UsersIcon className="w-6 h-6" />} />

                                    </div>
                                    <div className="card">
                                        <h2 className="font-semibold text-gray-800 mb-1">Recent Jobs</h2>
                                        <JobTable jobs={jobs.slice(0, 5)} onToggle={handleToggle} onDelete={handleDelete} />
                                    </div>
                                </div>
                            )}

                            {tab === "My Jobs" && (
                                <div className="card">
                                    <h2 className="font-semibold text-gray-800 mb-4">All Posted Jobs</h2>
                                    <JobTable jobs={jobs} onToggle={handleToggle} onDelete={handleDelete} />
                                </div>
                            )}

                            {tab === "Company Profile" && (
                                <div className="card">
                                    <h2 className="font-semibold text-gray-800 mb-4">Company Profile</h2>
                                    <ProfileForm />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const JobTable = ({ jobs, onToggle, onDelete }) => {
    if (!jobs.length) return (
        <div className="text-center py-12">
            {/*<p className="text-4xl mb-3">💼</p>*/}
            <p className="text-4xl mb-3"><BriefcaseIcon className="w-6 h-6" /></p>
            <p className="text-gray-500">No jobs posted yet</p>
            <Link to="/employer/jobs/create" className="btn-primary mt-4 inline-flex">Post a Job</Link>
        </div>
    );

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
                <thead>
                <tr className="border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wide">
                    <th className="text-left py-2 pr-4">Title</th>
                    <th className="text-left py-2 pr-4">Status</th>
                    <th className="text-left py-2 pr-4">Applicants</th>
                    <th className="text-left py-2 pr-4">Posted</th>
                    <th className="text-left py-2">Actions</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {jobs.map((job) => (
                    <tr key={job._id} className="hover:bg-gray-50">
                        <td className="py-3 pr-4 font-medium text-gray-900 max-w-[180px] truncate">{job.title}</td>
                        <td className="py-3 pr-4">
                            <span className={`badge ${statusColor(job.status)}`}>{capitalise(job.status)}</span>
                        </td>
                        <td className="py-3 pr-4 text-gray-600">{job.applicantsCount || 0}</td>
                        <td className="py-3 pr-4 text-gray-500">{formatDate(job.createdAt)}</td>
                        <td className="py-3">
                            <div className="flex items-center gap-2">
                                <Link to={`/employer/jobs/${job._id}/applicants`}
                                      className="text-indigo-600 hover:underline text-xs font-medium">
                                    Applicants
                                </Link>
                                <Link to={`/employer/jobs/${job._id}/edit`}
                                      className="text-blue-600 hover:underline text-xs font-medium">
                                    Edit
                                </Link>
                                <button onClick={() => onToggle(job._id)}
                                        className="text-yellow-600 hover:underline text-xs font-medium">
                                    {job.status === "open" ? "Close" : "Open"}
                                </button>
                                <button onClick={() => onDelete(job._id)}
                                        className="text-red-500 hover:underline text-xs font-medium">
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployerDashboard;