import React, { useState } from "react";
import Alert from "../Common/Alert";

const JOB_TYPES   = ["full-time", "part-time", "contract", "internship", "freelance"];
const EXP_LEVELS  = ["entry", "mid", "senior", "lead", "manager"];

const defaultForm = {
    title: "", description: "", requirements: "", responsibilities: "",
    skills: "", location: "", jobType: "full-time", experienceLevel: "entry",
    salaryMin: "", salaryMax: "", category: "", deadline: "", isRemote: false, status: "open",
};

const JobForm = ({ initialValues = {}, onSubmit, loading }) => {
    const [form, setForm]   = useState({ ...defaultForm, ...initialValues });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        if (!form.title || !form.description || !form.location) {
            setError("Title, description, and location are required");
            return;
        }
        if (form.salaryMin && form.salaryMax && Number(form.salaryMin) > Number(form.salaryMax)) {
            setError("Minimum salary cannot exceed maximum salary");
            return;
        }
        const payload = {
            ...form,
            skills:           form.skills.split(",").map((s) => s.trim()).filter(Boolean),
            requirements:     form.requirements.split("\n").filter(Boolean),
            responsibilities: form.responsibilities.split("\n").filter(Boolean),
        };
        onSubmit(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && <Alert type="error" message={error} onClose={() => setError("")} />}

            {/* Basic Info */}
            <div className="card space-y-4">
                <h3 className="text-base font-semibold text-gray-800 border-b pb-2">Basic Information</h3>

                <div>
                    <label className="label">Job Title *</label>
                    <input name="title" type="text" value={form.title} onChange={handleChange}
                           className="input" placeholder="e.g. Senior React Developer" required />
                </div>

                <div>
                    <label className="label">Description *</label>
                    <textarea name="description" rows={5} value={form.description} onChange={handleChange}
                              className="input" placeholder="Describe the role, company culture, benefits…" required />
                </div>

                <div>
                    <label className="label">Requirements (one per line)</label>
                    <textarea name="requirements" rows={4} value={form.requirements} onChange={handleChange}
                              className="input" placeholder={"3+ years React experience\nStrong TypeScript skills"} />
                </div>

                <div>
                    <label className="label">Responsibilities (one per line)</label>
                    <textarea name="responsibilities" rows={4} value={form.responsibilities} onChange={handleChange}
                              className="input" placeholder={"Build scalable front-end features\nCollaborate with design team"} />
                </div>
            </div>

            {/* Details */}
            <div className="card space-y-4">
                <h3 className="text-base font-semibold text-gray-800 border-b pb-2">Job Details</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="label">Location *</label>
                        <input name="location" type="text" value={form.location} onChange={handleChange}
                               className="input" placeholder="e.g. Bangalore, KA" required />
                    </div>
                    <div>
                        <label className="label">Category</label>
                        <input name="category" type="text" value={form.category} onChange={handleChange}
                               className="input" placeholder="e.g. Engineering, Marketing" />
                    </div>
                    <div>
                        <label className="label">Job Type</label>
                        <select name="jobType" value={form.jobType} onChange={handleChange} className="input">
                            {JOB_TYPES.map((t) => (
                                <option key={t} value={t} className="capitalize">{t}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Experience Level</label>
                        <select name="experienceLevel" value={form.experienceLevel} onChange={handleChange} className="input">
                            {EXP_LEVELS.map((l) => (
                                <option key={l} value={l} className="capitalize">{l}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Min Salary (INR)</label>
                        <input name="salaryMin" type="number" value={form.salaryMin} onChange={handleChange}
                               className="input" placeholder="e.g. 500000" />
                    </div>
                    <div>
                        <label className="label">Max Salary (INR)</label>
                        <input name="salaryMax" type="number" value={form.salaryMax} onChange={handleChange}
                               className="input" placeholder="e.g. 1000000" />
                    </div>
                    <div>
                        <label className="label">Application Deadline</label>
                        <input name="deadline" type="date" value={form.deadline} onChange={handleChange}
                               className="input" />
                    </div>
                    <div>
                        <label className="label">Status</label>
                        <select name="status" value={form.status} onChange={handleChange} className="input">
                            <option value="open">Open</option>
                            <option value="draft">Draft</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="label">Skills (comma separated)</label>
                    <input name="skills" type="text" value={form.skills} onChange={handleChange}
                           className="input" placeholder="React, TypeScript, Node.js…" />
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input name="isRemote" type="checkbox" checked={form.isRemote} onChange={handleChange}
                           className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                    <span className="text-sm text-gray-700">Remote friendly</span>
                </label>
            </div>

            <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? "Saving…" : "Save Job"}
            </button>
        </form>
    );
};

export default JobForm;