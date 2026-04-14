import React, { useState, useEffect } from "react";
import api from "../../services/api";
import Alert from "../Common/Alert";
import Loader from "../Common/Loader";
import toast from "react-hot-toast";

const ProfileForm = () => {
    const [profile, setProfile] = useState({
        bio: "", skills: "", desiredJobTitle: "", expectedSalary: "",
        phone: "", location: "", linkedIn: "", github: "", portfolio: "",
    });
    const [loading, setLoading]   = useState(true);
    const [saving,  setSaving]    = useState(false);
    const [error,   setError]     = useState("");

    useEffect(() => {
        api.get("/users/profile")
            .then(({ data }) => {
                setProfile({
                    bio:             data.bio             || "",
                    skills:          (data.skills || []).join(", "),
                    desiredJobTitle: data.desiredJobTitle || "",
                    expectedSalary:  data.expectedSalary  || "",
                    phone:           data.phone           || "",
                    location:        data.location        || "",
                    linkedIn:        data.linkedIn        || "",
                    github:          data.github          || "",
                    portfolio:       data.portfolio       || "",
                });
            })
            .catch(() => setError("Failed to load profile"))
            .finally(() => setLoading(false));
    }, []);

    const handleChange = (e) =>
        setProfile((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");
        try {
            const payload = {
                ...profile,
                skills: profile.skills.split(",").map((s) => s.trim()).filter(Boolean),
            };
            await api.put("/users/profile", payload);
            toast.success("Profile updated!");
        } catch (err) {
            setError(err.response?.data?.message || "Update failed");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && <Alert type="error" message={error} />}

            <div>
                <label className="label">Bio</label>
                <textarea name="bio" rows={3} value={profile.bio} onChange={handleChange}
                          className="input" placeholder="Brief professional summary…" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="label">Desired Job Title</label>
                    <input name="desiredJobTitle" type="text" value={profile.desiredJobTitle}
                           onChange={handleChange} className="input" placeholder="e.g. Frontend Developer" />
                </div>
                <div>
                    <label className="label">Expected Salary (INR)</label>
                    <input name="expectedSalary" type="number" value={profile.expectedSalary}
                           onChange={handleChange} className="input" placeholder="e.g. 600000" />
                </div>
            </div>

            <div>
                <label className="label">Skills (comma separated)</label>
                <input name="skills" type="text" value={profile.skills}
                       onChange={handleChange} className="input"
                       placeholder="React, Node.js, MongoDB…" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="label">Phone</label>
                    <input name="phone" type="tel" value={profile.phone}
                           onChange={handleChange} className="input" placeholder="+91 9XXXXXXXXX" />
                </div>
                <div>
                    <label className="label">Location</label>
                    <input name="location" type="text" value={profile.location}
                           onChange={handleChange} className="input" placeholder="City, State" />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label className="label">LinkedIn URL</label>
                    <input name="linkedIn" type="url" value={profile.linkedIn}
                           onChange={handleChange} className="input" placeholder="https://linkedin.com/in/…" />
                </div>
                <div>
                    <label className="label">GitHub URL</label>
                    <input name="github" type="url" value={profile.github}
                           onChange={handleChange} className="input" placeholder="https://github.com/…" />
                </div>
                <div>
                    <label className="label">Portfolio URL</label>
                    <input name="portfolio" type="url" value={profile.portfolio}
                           onChange={handleChange} className="input" placeholder="https://…" />
                </div>
            </div>

            <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? "Saving…" : "Save Profile"}
            </button>
        </form>
    );
};

export default ProfileForm;