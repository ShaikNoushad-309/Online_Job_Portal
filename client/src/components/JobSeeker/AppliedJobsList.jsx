import React from "react";
import { Link } from "react-router-dom";
import { formatRelativeTime, statusColor, capitalise } from "../../utils/formatters";
import {
    DocumentTextIcon as FileTextIcon,
} from '@heroicons/react/24/outline';

const AppliedJobsList = ({ applications, onWithdraw }) => {
    if (!applications?.length) {
        return (
            <div className="text-center py-12">
                {/*<p className="text-4xl mb-3">📋</p>*/}
                <p className="text-4xl mb-3 flex justify-center"><FileTextIcon className="w-7 h-7" /></p>
                <p className="text-gray-500 font-medium">No applications yet</p>
                <Link to="/" className="btn-primary mt-4 inline-flex">Browse Jobs</Link>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {applications.map((app) => (
                <div key={app._id}
                     className="card flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-shadow p-4">
                    <div className="flex-1">
                        <Link
                            to={`/jobs/${app.job?._id}`}
                            className="text-base font-semibold text-gray-900 hover:text-indigo-600"
                        >
                            {app.job?.title || "Job Deleted"}
                        </Link>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                            {app.job?.location && (
                                <span className="text-xs text-gray-500">📍 {app.job.location}</span>
                            )}
                            {app.job?.jobType && (
                                <span className="text-xs text-gray-500 capitalize">• {app.job.jobType}</span>
                            )}
                            <span className="text-xs text-gray-400">
                Applied {formatRelativeTime(app.appliedAt)}
              </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
            <span className={`badge ${statusColor(app.status)}`}>
              {capitalise(app.status)}
            </span>
                        {!["hired", "rejected"].includes(app.status) && !app.isWithdrawn && (
                            <button
                                onClick={() => onWithdraw(app._id)}
                                className="cursor-pointer text-xs text-red-500 hover:text-red-700 font-medium"
                            >
                                Withdraw
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AppliedJobsList;