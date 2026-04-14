import React, { createContext, useContext, useState, useCallback } from "react";
import * as jobService from "../services/jobService";

const JobContext = createContext(null);

const initialFilters = {
    keyword: "", location: "", jobType: "",
    experienceLevel: "", isRemote: "", salaryMin: "", salaryMax: "",
    category: "", page: 1, limit: 10, sort: "-createdAt",
};

export const JobProvider = ({ children }) => {
    const [jobs,       setJobs]       = useState([]);
    const [pagination, setPagination] = useState({});
    const [filters,    setFilters]    = useState(initialFilters);
    const [loading,    setLoading]    = useState(false);
    const [error,      setError]      = useState(null);

    const fetchJobs = useCallback(async (overrides = {}) => {
        setLoading(true);
        setError(null);
        try {
            const params = { ...filters, ...overrides };
            const data   = await jobService.getJobs(params);
            setJobs(data.jobs);
            setPagination(data.pagination);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load jobs");
        } finally {
            setLoading(false);
        }
    }, [filters]);

    const updateFilters = useCallback((updates) => {
        setFilters((prev) => ({ ...prev, ...updates, page: 1 }));
    }, []);

    const resetFilters = useCallback(() => setFilters(initialFilters), []);

    const changePage = useCallback((page) => {
        setFilters((prev) => ({ ...prev, page }));
    }, []);

    return (
        <JobContext.Provider
            value={{
                jobs, pagination, filters, loading, error,
                fetchJobs, updateFilters, resetFilters, changePage,
            }}
        >
            {children}
        </JobContext.Provider>
    );
};

export const useJobs = () => {
    const ctx = useContext(JobContext);
    if (!ctx) throw new Error("useJobs must be used within JobProvider");
    return ctx;
};