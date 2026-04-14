import React, { useState } from "react";
import api from "../../services/api";
import Alert from "../Common/Alert";
import toast from "react-hot-toast";
import {Link} from "react-router-dom";
import {
    DocumentTextIcon as FileTextIcon
} from '@heroicons/react/24/outline';

const ALLOWED = ["application/pdf", "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

const ResumeUpload = ({ currentResume, onUploaded }) => {
    const [file,     setFile]     = useState(null);
    const [loading,  setLoading]  = useState(false);
    const [error,    setError]    = useState("");
    const [dragOver, setDragOver] = useState(false);

    const BACKEND_URL =  "http://localhost:3000/";

    // Function to get full file URL
    const getFullFileUrl = (filePath) => {
        if (!filePath) return "#";

        // If it's already a full URL, return as is
        if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
            return filePath;
        }

        // Remove any leading slashes and construct the URL
        const cleanPath = filePath.startsWith("/") ? filePath.slice(1) : filePath;

        // Make sure the URL points to your backend's static file serving endpoint
        // This assumes your backend serves uploaded files from /uploads or similar
        const fullUrl = `${BACKEND_URL}${cleanPath}`;

        console.log("File path:", filePath);
        console.log("Full URL:", fullUrl);

        return fullUrl;
    }

    const handleFile = (f) => {
        setError("");
        if (!ALLOWED.includes(f.type)) { setError("Only PDF or Word files are allowed"); return; }
        if (f.size > 5 * 1024 * 1024) { setError("File must be under 5MB"); return; }
        setFile(f);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return;
        console.log("Resume to upload: ", file.name, file.type, file.size, file.lastModified, "bytes")
        console.log("Resume to upload: ", file);
        setLoading(true);
        setError("");
        try {
            const fd = new FormData();
            fd.append("resume", file);
            const { data } = await api.post("/users/resume", fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            toast.success("Resume uploaded!");
            onUploaded?.(data.resume);
            setFile(null);
        } catch (err) {
            setError(err.response?.data?.message || "Upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            {error && <Alert type="error" message={error} onClose={() => setError("")} />}

            {currentResume?.url && (
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    {/*<span className="text-green-600 text-xl">📄</span>*/}
                    <span className="text-green-600 text-xl"><FileTextIcon className="w-7 h-7" /></span>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-green-800">Current Resume</p>
                        <a href={getFullFileUrl(currentResume.url)} target="_blank" rel="noreferrer"
                           className="text-xs text-green-600 hover:underline">View / Download</a>
                    </div>
                </div>
            )}

            <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-colors ${dragOver
                    ? "border-indigo-400 bg-indigo-50"
                    : "border-gray-300 hover:border-indigo-300"}`}
                onClick={() => document.getElementById("resume-input").click()}
            >
                <p className="text-3xl mb-2">📁</p>
                <p className="text-sm font-medium text-gray-700">
                    {file ? file.name : "Drop your resume here or click to browse"}
                </p>
                <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX — max 5MB</p>
                <input
                    id="resume-input" type="file" className="hidden"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
                />
            </div>

            {file && (
                <button onClick={handleUpload} disabled={loading} className="btn-primary">
                    {loading ? "Uploading…" : "Upload Resume"}
                </button>
            )}
        </div>
    );
};

export default ResumeUpload;