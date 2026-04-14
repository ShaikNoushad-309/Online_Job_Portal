import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";
import * as authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user,    setUser]    = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore session on mount
    useEffect(() => {
        const stored = localStorage.getItem("user");
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setUser(parsed);
                api.defaults.headers.common["Authorization"] = `Bearer ${parsed.token}`;
            } catch (_) {
                localStorage.removeItem("user");
            }
        }
        setLoading(false);
    }, []);

    const login = useCallback(async (credentials) => {
        const data = await authService.login(credentials);
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
        api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
        return data;
    }, []);

    const registerUser = useCallback(async (info) => {
        const data = await authService.register(info);
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
        api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
        return data;
    }, []);

    const logout = useCallback(async () => {
        try { await authService.logout(); } catch (_) {}
        setUser(null);
        localStorage.removeItem("user");
        delete api.defaults.headers.common["Authorization"];
    }, []);

    const updateUser = useCallback((updates) => {
        setUser((prev) => {
            const updated = { ...prev, ...updates };
            localStorage.setItem("user", JSON.stringify(updated));
            return updated;
        });
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, login,  registerUser, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};

export default useAuth;