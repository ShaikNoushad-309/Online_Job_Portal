import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import JobForm from "../components/Employer/JobForm";
import * as jobService from "../services/jobService";
import toast from "react-hot-toast";

const CreateJob = () => {
    const navigate      = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (payload) => {
        setLoading(true);
        try {
            await jobService.createJob(payload);
            toast.success("Job posted successfully!");
            navigate("/employer/dashboard");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
                <p className="text-sm text-gray-500 mt-1">Fill in the details to attract the right candidates</p>
            </div>
            <JobForm onSubmit={handleSubmit} loading={loading} />
        </div>
    );
};

export default CreateJob;