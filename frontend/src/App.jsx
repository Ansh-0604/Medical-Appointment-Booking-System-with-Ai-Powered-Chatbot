import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import DashboardDoctor from "./pages/dashboard/DashboardDoctor";
import DashboardPatient from "./pages/dashboard/DashboardPatient";
import LoginDoctor from "./pages/login/LoginDoctor";
import LoginPatient from "./pages/login/LoginPatient";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import { useState, useEffect } from "react";
import axios from "axios";
import Chatbot from "./pages/Chatbot"; 

const App = () => {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/auth/me", { withCredentials: true })
      .then(response => {
        setUserRole(response.data.role);
        setLoading(false);
      })
      .catch(() => {
        setUserRole(null);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/chatbot" element={<Chatbot />} />
        {/* Redirect to correct dashboard based on user role */}
        <Route path="/dashboard" element={
          userRole === "doctor" ? <Navigate to="/dashboard-doctor" /> : 
          userRole === "patient" ? <Navigate to="/dashboard-patient" /> : 
          <Navigate to="/login-patient" />
        } />
       

        {/* Protected Dashboard Routes */}
        <Route path="/dashboard-doctor" element={<ProtectedRoute><DashboardDoctor /></ProtectedRoute>} />
        <Route path="/dashboard-patient" element={<ProtectedRoute><DashboardPatient /></ProtectedRoute>} />

        {/* Separate Login Pages */}
        <Route path="/login-doctor" element={<LoginDoctor />} />
        <Route path="/login-patient" element={<LoginPatient />} />

        {/* Signup Page */}
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
};

export default App;
