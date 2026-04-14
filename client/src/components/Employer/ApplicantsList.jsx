import React from "react";
import { formatDate, statusColor, capitalise } from "../../utils/formatters";
import ShortlistButton from "./ShortlistButton";
import {
    DocumentTextIcon as FileTextIcon,
} from '@heroicons/react/24/outline';

const ApplicantsList = ({ applications, onStatusChange }) => {
    if (!applications?.length) {
        return (
            <div className="text-center py-12">
                <p className="text-4xl mb-3">👥</p>
                <p className="text-gray-500">No applicants yet</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {applications.map((app) => (
                <div key={app._id} className="card flex flex-col sm:flex-row gap-4 p-4">
                    {/* Applicant info */}
                    {/*<div className="flex items-start gap-3 flex-1">*/}
                    {/*    <img*/}
                    {/*        src={*/}
                    {/*            app.applicant?.avatar ||*/}
                    {/*            `https://ui-avatars.com/api/?name=${encodeURIComponent(app.applicant?.name || "?")}&background=6366f1&color=fff`*/}
                    {/*        }*/}
                    {/*        alt={app.applicant?.name}*/}
                    {/*        className="h-10 w-10 rounded-full object-cover flex-shrink-0"*/}
                    {/*    />*/}
                    {/*    <div className="flex-1 min-w-0">*/}
                    {/*        <p className="font-semibold text-gray-900 truncate">{app.applicant?.name}</p>*/}
                    {/*        <p className="text-xs text-gray-500">{app.applicant?.email}</p>*/}
                    {/*        {app.coverLetter && (*/}
                    {/*            <p className="text-xs text-gray-600 mt-1 line-clamp-2">{app.coverLetter}</p>*/}
                    {/*        )}*/}
                    {/*        <p className="text-xs text-gray-400 mt-1">Applied {formatDate(app.appliedAt)}</p>*/}
                    {/*    </div>*/}
                    {/*</div>*/}

                    <div className="flex items-start gap-3 flex-1">
                        <div className="h-10 w-10 rounded-full flex-shrink-0 bg-indigo-500 flex items-center justify-center text-white text-xl font-medium text-sm">
                            {app.applicant?.avatar ? (
                                <img src={app.applicant.avatar} alt={app.applicant?.name} className="h-10 w-10 rounded-full object-cover" />
                            ) : (
                                app.applicant?.name?.charAt(0).toUpperCase() || "?"
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 truncate">{app.applicant?.name}</p>
                            <p className="text-xs text-gray-500">{app.applicant?.email}</p>
                            {app.coverLetter && (
                                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{app.coverLetter}</p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">Applied {formatDate(app.appliedAt)}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className={`badge ${statusColor(app.status)}`}>{capitalise(app.status)}</span>

                        {app.resumeUrl && (
                            <a href={app.resumeUrl} target="_blank" rel="noreferrer"
                               className="btn-secondary text-xs px-2 py-1 flex gap-1">
                                {/*📄 Resume*/}
                                <FileTextIcon className="w-3  h-3 " /> Resume
                            </a>
                        )}

                        <div className="flex gap-2">
                            <ShortlistButton
                                currentStatus={app.status}
                                onStatusChange={(status) => onStatusChange(app._id, status)}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ApplicantsList;