import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import * as jobService from "../services/jobService";
import * as applicationService from "../services/applicationService";
import  useAuth  from "../context/AuthContext.jsx";
import Loader from "../components/Common/Loader";
import Alert from "../components/Common/Alert";
import { formatDate, formatSalary, statusColor, capitalise } from "../utils/formatters";
import toast from "react-hot-toast";

const JobDetails = () => {
    const { id }        = useParams();
    const { user }      = useAuth();
    const navigate      = useNavigate();

    const [job,          setJob]          = useState(null);
    const [loading,      setLoading]      = useState(true);
    const [applying,     setApplying]     = useState(false);
    const [showModal,    setShowModal]    = useState(false);
    const [coverLetter,  setCoverLetter]  = useState("");
    const [resumeFile,   setResumeFile]   = useState(null);
    const [error,        setError]        = useState("");
    const [hasApplied,   setHasApplied]   = useState(false);

    useEffect(() => {
        jobService.getJobById(id)
            .then(setJob)
            .catch(() => setError("Job not found"))
            .finally(() => setLoading(false));
    }, [id]);

    const handleApply = async (e) => {
        e.preventDefault();
        setApplying(true);
        setError("");
        try {
            const fd = new FormData();
            if (coverLetter) fd.append("coverLetter", coverLetter);
            if (resumeFile)  fd.append("resume", resumeFile);
            await applicationService.applyForJob(id, fd);
            toast.success("Application submitted!");
            setHasApplied(true);
            setShowModal(false);
        } catch (err) {
            setError(err.response?.data?.message || "Application failed");
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <Loader />;
    if (!job)    return (
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <p className="text-5xl mb-4">🔍</p>
            <h2 className="text-xl font-semibold text-gray-800">Job not found</h2>
            <Link to="/" className="btn-primary mt-4 inline-flex">Browse Jobs</Link>
        </div>
    );

    const isEmployer  = user?.role === "employer";
    const isJobseeker = user?.role === "jobseeker";
    const isOwner     = user && job.employer?._id === user._id;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="card mb-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                        <p className="text-gray-600 mt-1">{job.employer?.name}</p>
                    </div>
                    <span className={`badge self-start ${statusColor(job.status)} text-sm px-3 py-1`}>
            {capitalise(job.status)}
          </span>
                </div>

                {/* Meta badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                    <span className="badge bg-gray-100 text-gray-700">📍 {job.location}</span>
                    <span className="badge bg-indigo-50 text-indigo-700 capitalize">{job.jobType}</span>
                    <span className="badge bg-purple-50 text-purple-700 capitalize">{job.experienceLevel}</span>
                    {job.isRemote && <span className="badge bg-emerald-50 text-emerald-700">Remote</span>}
                    {job.category && <span className="badge bg-yellow-50 text-yellow-700">{job.category}</span>}
                </div>

                {/* Salary & Deadline */}
                <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-700">
                    <div>
                        <span className="text-gray-400">Salary: </span>
                        <span className="font-medium">{formatSalary(job.salaryMin, job.salaryMax)}</span>
                    </div>
                    {job.deadline && (
                        <div>
                            <span className="text-gray-400">Deadline: </span>
                            <span className="font-medium">{formatDate(job.deadline)}</span>
                        </div>
                    )}
                    <div>
                        <span className="text-gray-400">Posted: </span>
                        <span className="font-medium">{formatDate(job.createdAt)}</span>
                    </div>
                    <div>
                        <span className="text-gray-400">Views: </span>
                        <span className="font-medium">{job.views}</span>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-6 flex gap-3">
                    {isJobseeker && job.status === "open" && (
                        <button
                            onClick={() => setShowModal(true)}
                            disabled={hasApplied}
                            className="btn-primary disabled:opacity-60"
                        >
                            {hasApplied ? "✓ Applied" : "Apply Now"}
                        </button>
                    )}
                    {isOwner && (
                        <>
                            <Link to={`/employer/jobs/${job._id}/edit`} className="btn-secondary">Edit Job</Link>
                            <Link to={`/employer/jobs/${job._id}/applicants`} className="btn-secondary">
                                View Applicants ({job.applicantsCount})
                            </Link>
                        </>
                    )}
                    {!user && (
                        <Link to="/login" className="btn-primary">Login to Apply</Link>
                    )}
                </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Section title="Description">
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed">{job.description}</p>
                    </Section>

                    {job.requirements?.length > 0 && (
                        <Section title="Requirements">
                            <ul className="list-disc list-inside space-y-1 text-gray-700">
                                {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
                            </ul>
                        </Section>
                    )}

                    {job.responsibilities?.length > 0 && (
                        <Section title="Responsibilities">
                            <ul className="list-disc list-inside space-y-1 text-gray-700">
                                {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                            </ul>
                        </Section>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    {job.skills?.length > 0 && (
                        <div className="card">
                            <h3 className="font-semibold text-gray-800 mb-3">Required Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((s) => (
                                    <span key={s} className="badge bg-indigo-50 text-indigo-700">{s}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Apply Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-gray-900">Apply for {job.title}</h2>
                                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-700">✕</button>
                            </div>
                            {error && <Alert type="error" message={error} onClose={() => setError("")} />}
                            <form onSubmit={handleApply} className="space-y-4">
                                <div>
                                    <label className="label">Cover Letter (optional)</label>
                                    <textarea rows={5} value={coverLetter}
                                              onChange={(e) => setCoverLetter(e.target.value)}
                                              className="input" placeholder="Introduce yourself and explain why you're a great fit…" />
                                </div>
                                <div>
                                    <label className="label">Attach Resume (optional)</label>
                                    <input type="file" accept=".pdf,.doc,.docx"
                                           onChange={(e) => setResumeFile(e.target.files[0])}
                                           className="block w-full text-sm text-gray-500
                               file:mr-4 file:py-2 file:px-4 file:rounded-lg
                               file:border-0 file:text-sm file:font-medium
                               file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                                </div>
                                <div className="flex gap-3 justify-end">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                                    <button type="submit" className="btn-primary" disabled={applying}>
                                        {applying ? "Submitting…" : "Submit Application"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const Section = ({ title, children }) => (
    <div className="card">
        <h2 className="font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-100">{title}</h2>
        {children}
    </div>
);

export default JobDetails;