import axios from "axios";
import toast from "react-hot-toast";

const api = axios.create({
    // baseURL:         process.env.REACT_APP_API_URL || "http://localhost:5000/api",

    baseURL:         "http://localhost:3000/api/",
    withCredentials: true,
    timeout:         25000,
});

// Attach token from storage on every request
api.interceptors.request.use(
    (config) => {
        const stored = localStorage.getItem("user");
        if (stored) {
            try {
                const { token } = JSON.parse(stored);
                if (token) config.headers.Authorization = `Bearer ${token}`;
            } catch (_) {}
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle 401 globally — clear session and redirect
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("user");
            window.location.href = "/login";
        } else if (error.response?.status >= 500) {
            toast.error("Server error. Please try again later.");
        }
        return Promise.reject(error);
    }
);

export default api;