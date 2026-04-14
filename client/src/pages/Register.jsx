import React from "react";
import RegisterForm from "../components/Auth/RegisterForm";

const Register = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
            <div className="text-center mb-8">
                <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">JP</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
                <p className="text-gray-500 text-sm mt-1">Join thousands of job seekers and employers</p>
            </div>
            <div className="card">
                <RegisterForm />
            </div>
        </div>
    </div>
);

export default Register;