import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import JobForm from "../components/Employer/JobForm";
import * as jobService from "../services/jobService";
import Loader from "../components/Common/Loader";
import { formatDateInput } from "../utils/formatters";
import toast from "react-hot-toast";

const EditJob = () => {
    const { id }        = useParams();
    const navigate      = useNavigate();
    const [job,     setJob]     = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving,  setSaving]  = useState(false);

    useEffect(() => {
        jobService.getJobById(id)
            .then((data) => setJob(data))
            .catch(() => toast.error("Failed to load job"))
            .finally(() => setLoading(false));
    }, [id]);

    const handleSubmit = async (payload) => {
        setSaving(true);
        try {
            await jobService.updateJob(id, payload);
            toast.success("Job updated!");
            navigate("/employer/dashboard");
        } catch (err) {
            toast.error(err.response?.data?.message || "Update failed");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loader />;
    if (!job)    return <p className="text-center py-16 text-gray-500">Job not found</p>;

    // Prepare initial values for the form
    const initialValues = {
        ...job,
        skills:           (job.skills || []).join(", "),
        requirements:     (job.requirements || []).join("\n"),
        responsibilities: (job.responsibilities || []).join("\n"),
        deadline:         job.deadline ? formatDateInput(job.deadline) : "",
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Edit Job</h1>
                <p className="text-sm text-gray-500 mt-1">{job.title}</p>
            </div>
            <JobForm initialValues={initialValues} onSubmit={handleSubmit} loading={saving} />
        </div>
    );
};

export default EditJob;