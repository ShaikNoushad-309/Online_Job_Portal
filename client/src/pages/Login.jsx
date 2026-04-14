import React from "react";
import LoginForm from "../components/Auth/LoginForm";

const Login = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
            <div className="text-center mb-8">
                <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">JP</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
                <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
            </div>
            <div className="card">
                <LoginForm />
            </div>
        </div>
    </div>
);

export default Login;

// // Login Component - Already optimized with responsive Tailwind classes
// import React from "react";
// import LoginForm from "../components/Auth/LoginForm";
//
// const Login = () => (
//     <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
//         <div className="w-full max-w-md mx-auto">
//             <div className="text-center mb-6 sm:mb-8 lg:mb-10">
//                 <div className="h-12 w-12 sm:h-14 sm:w-14 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
//                     <span className="text-white font-bold text-lg sm:text-xl">JP</span>
//                 </div>
//                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//                     Welcome back
//                 </h1>
//                 <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base mt-2">
//                     Sign in to your account
//                 </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 transition-all duration-200">
//                 <LoginForm />
//             </div>
//         </div>
//     </div>
// );
//
// export default Login;