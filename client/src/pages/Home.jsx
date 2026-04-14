import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext.jsx";
import Loader from "../components/Common/Loader";
import Pagination from "../components/Common/Pagination";
import { formatSalary, formatRelativeTime, statusColor, capitalise, truncate } from "../utils/formatters";
import {
    MagnifyingGlassIcon as SearchIcon,
} from '@heroicons/react/24/outline';

const JOB_TYPES  = ["full-time", "part-time", "contract", "internship", "freelance"];
const EXP_LEVELS = ["entry", "mid", "senior", "lead", "manager"];

const JobCard = ({ job }) => (
    <Link
        to={`/jobs/${job._id}`}
        className="card block hover:shadow-md hover:border-indigo-200 transition-all group"
    >
        <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 truncate">
                    {job.title}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{job.employer?.name}</p>
            </div>
            <span className={`badge flex-shrink-0 ${statusColor(job.status)}`}>
        {capitalise(job.status)}
      </span>
        </div>

        <p className="text-sm text-gray-600 mt-2">{truncate(job.description)}</p>

        <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="badge bg-gray-100 text-gray-600">📍 {job.location}</span>
            <span className="badge bg-indigo-50 text-indigo-700 capitalize">{job.jobType}</span>
            {job.isRemote && <span className="badge bg-emerald-50 text-emerald-700">Remote</span>}
            <span className="badge bg-purple-50 text-purple-700 capitalize">{job.experienceLevel}</span>
        </div>

        <div className="flex items-center justify-between mt-3">
      <span className="text-sm font-medium text-gray-700">
        {formatSalary(job.salaryMin, job.salaryMax)}
      </span>
            <span className="text-xs text-gray-400">{formatRelativeTime(job.createdAt)}</span>
        </div>
    </Link>
);

const Home = () => {
    const { jobs, pagination, filters, loading, error, fetchJobs, updateFilters, resetFilters, changePage } = useJobs();
    const [search, setSearch] = useState(filters.keyword || "");

    useEffect(() => { fetchJobs(); }, [filters]);

    const handleSearch = (e) => {
        e.preventDefault();
        updateFilters({ keyword: search });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero */}
            <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                    Find Your <span className="text-indigo-600">Dream Job</span>
                </h1>
                <p className="text-gray-500 mt-2">Browse thousands of openings from top companies</p>

                <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto mt-6">
                    <input
                        type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Job title, skill, or keyword…"
                        className="input flex-1"
                    />
                    <button type="submit" className="btn-primary px-6 cursor-pointer ">Search</button>
                </form>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Filters sidebar */}
                <aside className="w-full lg:w-60 flex-shrink-0">
                    <div className="card space-y-4 sticky top-24">
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold text-gray-800">Filters</h2>
                            <button onClick={() => { resetFilters(); setSearch(""); }}
                                    className="text-xs text-indigo-600 hover:underline">
                                Reset
                            </button>
                        </div>

                        <div>
                            <label className="label">Location</label>
                            <input type="text" placeholder="e.g. Mumbai"
                                   value={filters.location}
                                   onChange={(e) => updateFilters({ location: e.target.value })}
                                   className="input text-sm" />
                        </div>

                        <div>
                            <label className="label">Job Type</label>
                            <select value={filters.jobType}
                                    onChange={(e) => updateFilters({ jobType: e.target.value })}
                                    className="input text-sm">
                                <option value="">All</option>
                                {JOB_TYPES.map((t) => (
                                    <option key={t} value={t} className="capitalize">{t}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="label">Experience</label>
                            <select value={filters.experienceLevel}
                                    onChange={(e) => updateFilters({ experienceLevel: e.target.value })}
                                    className="input text-sm">
                                <option value="">All Levels</option>
                                {EXP_LEVELS.map((l) => (
                                    <option key={l} value={l} className="capitalize">{l}</option>
                                ))}
                            </select>
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox"
                                   checked={filters.isRemote === "true"}
                                   onChange={(e) => updateFilters({ isRemote: e.target.checked ? "true" : "" })}
                                   className="h-4 w-4 rounded border-gray-300 text-indigo-600" />
                            <span className="text-sm text-gray-700">Remote Only</span>
                        </label>

                        <div>
                            <label className="label">Min Salary</label>
                            <input type="number" placeholder="e.g. 300000"
                                   value={filters.salaryMin}
                                   onChange={(e) => updateFilters({ salaryMin: e.target.value })}
                                   className="input text-sm" />
                        </div>
                    </div>
                </aside>

                {/* Job list */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-600">
                            {pagination?.total ?? 0} jobs found
                        </p>
                        <select
                            value={filters.sort}
                            onChange={(e) => updateFilters({ sort: e.target.value })}
                            className="input text-sm w-44"
                        >
                            <option value="-createdAt" >Newest First</option>
                            <option value="createdAt" >Oldest First</option>
                            <option value="-salaryMax" >Highest Salary</option>
                        </select>
                    </div>

                    {loading ? (
                        <Loader />
                    ) : error ? (
                        <p className="text-center text-red-500 py-12">{error}</p>
                    ) : jobs?.length === 0 ? (
                        <div className="text-center py-16 flex flex-col items-center justify-center">
                            <p className="text-4xl mb-3"><SearchIcon className="h-7 w-7"/></p>
                            <p className="text-gray-500 font-medium">No jobs match your filters</p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4">
                                {jobs?.map((job) => <JobCard key={job._id} job={job} />)}
                            </div>
                            <Pagination
                                currentPage={pagination?.page}
                                totalPages={pagination?.totalPages}
                                onPageChange={changePage}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;