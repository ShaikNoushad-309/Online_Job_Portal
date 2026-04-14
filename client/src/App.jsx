// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "./context/AuthContext.jsx";
// import AppRoutes from "./routes.jsx";
// import Loader from "./components/Common/Loader";
// import './assets/index.css'
//
// const App = () => {
//   const { loading } = useAuth();
//   if (loading) return <Loader fullScreen />;
//   return <AppRoutes />;
// };
//
// export default App;



// import React from "react";
// import { useAuth } from "./context/AuthContext";
// import AppRoutes from "./routes";
// import Loader from "./components/Common/Loader";
//
// const App = () => {
//   const { loading } = useAuth();
//   if (loading) return <Loader fullScreen />;
//   return <AppRoutes />;
// };
//
// export default App;

import React from "react";
import  useAuth  from "./context/AuthContext";
import AppRoutes from "./routes";
import Loader from "./components/Common/Loader";

const App = () => {
  const { loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  return <AppRoutes />;
};

export default App;