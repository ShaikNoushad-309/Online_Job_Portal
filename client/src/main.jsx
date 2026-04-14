// // import { StrictMode } from 'react'
// // import { createRoot } from 'react-dom/client'
// // import App from './App.jsx'
// //
// // createRoot(document.getElementById('root')).render(
// //     <StrictMode>
// //         <App/>
// //     </StrictMode>,
// // )
//
//
//
// // ===============  NEW MAIN =============
//
// import React from "react";
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import "./assets/index.css";
// import App from "./App.jsx";
// import { AuthProvider } from "./context/AuthContext.jsx";
// import { JobProvider } from "./context/JobContext.jsx";
//
// createRoot(document.getElementById('root')).render(
//     <StrictMode>
//     <BrowserRouter>
//         <AuthProvider>
//             <JobProvider>
//                 <App />
//                 <Toaster
//                     position="top-right"
//                     toastOptions={{
//                         duration: 3500,
//                         style: { fontFamily: "Inter, sans-serif", fontSize: "14px" },
//                         success: { iconTheme: { primary: "#10b981", secondary: "#fff" } },
//                         error:   { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
//                     }}
//                 />
//             </JobProvider>
//         </AuthProvider>
//     </BrowserRouter>
//     </StrictMode>
// )

// ===============  NEW MAIN =============

import React from "react";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./assets/index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { JobProvider } from "./context/JobContext.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
            <AuthProvider>
                <JobProvider>
                    <App />
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            duration: 3500,
                            style: { fontFamily: "Inter, sans-serif", fontSize: "14px" },
                            success: { iconTheme: { primary: "#10b981", secondary: "#fff" } },
                            error:   { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
                        }}
                    />
                </JobProvider>
            </AuthProvider>
    </StrictMode>
)