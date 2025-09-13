// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// // Components
// import Navbar from "./Component/Navbar";
// // import Sidebar from "./Components/Sidebar";  // keep if you need later

// // Pages
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import Dashboard from "./Pages/Dashboard";
// import Students from "./Pages/Students";
// import Courses from "./Pages/Courses";
// import Settings from "./Pages/Settings";
// import Resources from "./Pages/Resources";
// // import Sidebar from "./Components/Sidebar";

// const App = () => {
//   return (
//     <Router>
//       {/* Top Navigation Bar */}
//       <Navbar />
//       {/* <Sidebar/> */}

//       {/* Routes */}
//       <Routes>
//         {/* Default route redirects to login */}
//         <Route path="/" element={<Navigate to="/login" replace />} />

//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/students" element={<Students />} />
//         <Route path="/courses" element={<Courses />} />
//         <Route path="/settings" element={<Settings />} />
//         <Route path="/resources" element={<Resources/>}/>

//         {/* Future Protected Routes example */}
//         {/* 
//         <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//         */}
//       </Routes>
//     </Router>
//   );
// };

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Component/Navbar";


// Pages
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import Courses from "./Pages/Courses";
import Settings from "./Pages/Settings";
import Resources from "./Pages/Resources";

// ProtectedRoute
import ProtectedRoute from "./Component/ProtectedRoute";

const App = () => {
  return (
    <Router>
      {/* Top Navbar */}
      <Navbar />
      
      {/* Sidebar can stay here if you want it on all pages */}
      {/* <Sidebar /> */}

      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

