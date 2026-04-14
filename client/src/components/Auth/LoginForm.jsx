// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext.jsx";
// import Alert from "../Common/Alert";
// import toast from "react-hot-toast";
//
// const LoginForm = () => {
//     const { login } = useAuth();
//     const navigate  = useNavigate();
//
//     const [form, setForm]       = useState({ email: "", password: "" });
//     const [error, setError]     = useState("");
//     const [loading, setLoading] = useState(false);
//
//     const handleChange = (e) =>
//         setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
//
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//         setLoading(true);
//         try {
//             await login(form);
//             toast.success("Welcome back!");
//             navigate("/dashboard");
//         } catch (err) {
//             setError(err.response?.data?.message || "Login failed");
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     return (
//         <form onSubmit={handleSubmit} className="space-y-5" noValidate>
//             {error && <Alert type="error" message={error} onClose={() => setError("")} />}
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
//                     name="password" type="password" placeholder="Your password"
//                     value={form.password} onChange={handleChange}
//                     className="input" required
//                 />
//                 <div className="text-right mt-1">
//                     <Link to="/forgot-password" className="text-xs text-indigo-600 hover:underline">
//                         Forgot password?
//                     </Link>
//                 </div>
//             </div>
//
//             <button type="submit" className="btn-primary w-full" disabled={loading}>
//                 {loading ? "Signing in…" : "Sign In"}
//             </button>
//
//             <p className="text-center text-sm text-gray-500">
//                 Don't have an account?{" "}
//                 <Link to="/register" className="text-indigo-600 font-medium hover:underline">
//                     Sign up
//                 </Link>
//             </p>
//         </form>
//     );
// };
//
// export default LoginForm;


import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import  useAuth  from "../../context/AuthContext.jsx";
import Alert from "../Common/Alert";
import toast from "react-hot-toast";
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const LoginForm = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm();

    const onSubmit = async (data) => {
        try {
            await login(data);
            toast.success("Welcome back!");
            navigate("/dashboard");
        } catch (err) {
            setError("root", {
                message: err.response?.data?.message || "Login failed"
            });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate={true}>
            {errors.root && (
                <Alert type="error" message={errors.root.message} onClose={() => setError("root", {})} />
            )}

            <div>
                <label className="label">Email Address</label>
                <input
                    type="email"
                    placeholder="you@example.com"
                    className={`input`}
                    {...register('email',{
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, // Removed backticks
                            message: "Invalid email address"
                        },
                        required:{value:true,message:'email is required'},
                        minLength: { value: 7, message: "email must be at least 7 characters long"},
                    })}
                />
                {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
            </div>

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
                {/*<div className="text-right mt-1">*/}
                {/*    <Link to="/forgot-password" className="text-xs text-indigo-600 hover:underline">*/}
                {/*        Forgot password?*/}
                {/*    </Link>*/}
                {/*</div>*/}
            </div>

            <button
                type="submit"
                className="btn-primary w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Signing in…" : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-500">
                Don't have an account?{" "}
                <Link to="/register" className="text-indigo-600 font-medium hover:underline">
                    Sign up
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;