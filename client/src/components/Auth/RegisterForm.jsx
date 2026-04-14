// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext.jsx";
// import RoleSelector from "./RoleSelector";
// import Alert from "../Common/Alert";
// import toast from "react-hot-toast";
//
// const RegisterForm = () => {
//     const { registerUser } = useAuth();
//     const navigate = useNavigate();
//
//     const [form, setForm]       = useState({ name: "", email: "", password: "", role: "jobseeker" });
//     const [error, setError]     = useState("");
//     const [loading, setLoading] = useState(false);
//
//     const handleChange = (e) =>
//         setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
//
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//         if (!form.name || !form.email || !form.password) {
//             setError("All fields are required");
//             return;
//         }
//         if (form.password.length < 6) {
//             setError("Password must be at least 6 characters");
//             return;
//         }
//         setLoading(true);
//         try {
//             await registerUser(form);
//             toast.success("Account created!");
//             navigate("/dashboard");
//         } catch (err) {
//             setError(err.response?.data?.message || "Registration failed");
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     return (
//         <form onSubmit={handleSubmit} className="space-y-5" noValidate={true}>
//             {error && <Alert type="error" message={error} onClose={() => setError("")} />}
//
//             <div>
//                 <label className="label">Full Name</label>
//                 <input
//                     name="name" type="text" placeholder="John Doe"
//                     value={form.name} onChange={handleChange}
//                     className="input" required
//                 />
//             </div>
//
//             <div>
//                 <label className="label">Email Address</label>
//                 <input
//                     name="email" type="email" placeholder="you@example.com"
//                     value={form.email} onChange={handleChange}
//                     className="input" required
//                 />
//             </div>
//
//             <div>
//                 <label className="label">Password</label>
//                 <input
//                     name="password" type="password" placeholder="Min. 6 characters"
//                     value={form.password} onChange={handleChange}
//                     className="input" required
//                 />
//             </div>
//
//             <div>
//                 <label className="label mb-2">I am a…</label>
//                 <RoleSelector value={form.role} onChange={(role) => setForm((p) => ({ ...p, role }))} />
//             </div>
//
//             <button type="submit" className="btn-primary w-full" disabled={loading}>
//                 {loading ? "Creating account…" : "Create Account"}
//             </button>
//
//             <p className="text-center text-sm text-gray-500">
//                 Already have an account?{" "}
//                 <Link to="/login" className="text-indigo-600 font-medium hover:underline">
//                     Sign in
//                 </Link>
//             </p>
//         </form>
//     );
// };
//
// export default RegisterForm;

import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import  useAuth  from "../../context/AuthContext.jsx";
import RoleSelector from "./RoleSelector";
import Alert from "../Common/Alert";
import toast from "react-hot-toast";
import {EyeIcon, EyeSlashIcon} from "@heroicons/react/24/outline/index.js";

const RegisterForm = () => {
    const { registerUser } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        setValue,
        watch
    } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "jobseeker"
        }
    });

    const selectedRole = watch("role");

    const onSubmit = async (data) => {
        console.log("Form data: ");
        console.log(data);

        try {
            await registerUser(data);
            toast.success("Account created!");
            navigate("/dashboard");
        } catch (err) {
            setError("root", {
                message: err.response?.data?.message || "Registration failed"
            });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            {errors.root && (
                <Alert type="error" message={errors.root.message} onClose={() => setError("root", {})} />
            )}

            <div>
                <label className="label">Full Name</label>
                <input
                    type="text"
                    placeholder="John Doe"
                    className={`input ${errors.name ? 'border-red-500' : ''}`}
                    {...register("name", {
                        required: "Full name is required",
                        minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters"
                        },
                        maxLength: {
                            value: 100,
                            message: "Name is too long"
                        }
                    })}
                />
                {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
            </div>

            <div>
                <label className="label">Email Address</label>
                <input
                    type="email"
                    placeholder="you@example.com"
                    className={`input ${errors.email ? 'border-red-500' : ''}`}
                    {...register("email", {
                        required: "Email address is required",
                        pattern: {
                            value: /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/,
                            message: "Please enter a valid email address"
                        }
                    })}
                />
                {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
            </div>

            {/*<div className="bg-gray-500 p-4 rounded-lg">*/}
            {/*    <label className="label">Password</label>*/}
            {/*    <input*/}
            {/*        type="password"*/}
            {/*        placeholder="Min. 6 characters"*/}
            {/*        className={`input ${errors.password ? 'border-red-500' : ''}`}*/}
            {/*        {...register("password", {*/}
            {/*            required: "Password is required",*/}
            {/*            minLength: {*/}
            {/*                value: 6,*/}
            {/*                message: "Password must be at least 6 characters"*/}
            {/*            },*/}
            {/*            maxLength: {*/}
            {/*                value: 128,*/}
            {/*                message: "Password is too long"*/}
            {/*            }*/}
            {/*        })}*/}
            {/*    />*/}
            {/*    {errors.password && (*/}
            {/*        <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>*/}
            {/*    )}*/}
            {/*</div>*/}

            <div>
                <label className="label">Password</label>
                {/*======= Left here at below div !!!!!!!!! */}
                <div className="relative ">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Your password"
                        className={`input w-full`}
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                    />
                    <button type="button" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? (
                            <EyeSlashIcon className="h-5 w-5 text-gray-500" />
                        ) : (
                            <EyeIcon className="h-5 w-5 text-gray-500" />
                        )}
                    </button>

                </div>

                {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                )}
            </div>

            <div>
                <label className="label mb-2">I am a…</label>
                <RoleSelector
                    value={selectedRole}
                    onChange={(role) => setValue("role", role)}
                />
            </div>

            <button
                type="submit"
                className="btn-primary w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating account…" : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link to="/login" className="text-indigo-600 font-medium hover:underline">
                    Sign in
                </Link>
            </p>
        </form>
    );
};

export default RegisterForm;