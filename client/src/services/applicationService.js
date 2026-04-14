import api from "./api";

export const applyForJob = async (jobId, formData) => {
    const res = await api.post(`/applications/${jobId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
};

export const getMyApplications = async (params = {}) => {
    const res = await api.get("/applications/me", { params });
    return res.data;
};

export const getJobApplications = async (jobId, params = {}) => {
    const res = await api.get(`/applications/job/${jobId}`, { params });
    return res.data;
};

export const getApplicationById = async (id) => {
    const res = await api.get(`/applications/${id}`);
    return res.data;
};

export const updateApplicationStatus = async (id, status, note = "") => {
    const res = await api.patch(`/applications/${id}/status`, { status, note });
    return res.data;
};

export const withdrawApplication = async (id) => {
    const res = await api.delete(`/applications/${id}`);
    return res.data;
};