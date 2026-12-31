import ServerNotifications from "./components/ServerNotifications";
import ProtectedRoute from "./components/ProtectedRoute";
import Feedback from "./components/Feedback";
import "./portal-upgrade.css";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import HRRegistration from "./pages/HRRegistration";
import EmployeeActivation from "./pages/EmployeeActivation";
import CandidateRegistration from "./pages/CandidateRegistration";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import HRDashboard from "./pages/HRDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import CandidateDashboard from "./pages/CandidateDashboard";

function App() {
  return (
    <BrowserRouter>
      <Feedback />
      <ServerNotifications />
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Registration */}
        <Route path="/register/hr" element={<HRRegistration />} />
        <Route path="/employee/activate" element={<EmployeeActivation />} />
        <Route
          path="/register/candidate"
          element={<CandidateRegistration />}
        />

        {/* Super Admin */}
        <Route
          path="/super-admin/dashboard"
          element={<ProtectedRoute allowedRole="SUPER_ADMIN"><SuperAdminDashboard /></ProtectedRoute>}
        />

        {/* HR Dashboard */}
        <Route path="/hr/dashboard" element={<ProtectedRoute allowedRole="HR"><HRDashboard /></ProtectedRoute>} />

        {/* Employee Dashboard */}
        <Route
          path="/employee/dashboard"
          element={<ProtectedRoute allowedRole="EMPLOYEE"><EmployeeDashboard /></ProtectedRoute>}
        />

        {/* Candidate Dashboard */}
        <Route
          path="/candidate/dashboard"
          element={<ProtectedRoute allowedRole="CANDIDATE"><CandidateDashboard /></ProtectedRoute>}
        />

        {/* Unknown Route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
