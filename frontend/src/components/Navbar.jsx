import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/auth/me", { withCredentials: true })
      .then(response => {
        console.log("Session Data:", response.data);
        setIsAuthenticated(true);
        setUserRole(response.data.user?.role || "");
      })
      .catch(error => {
        console.error("Auth check failed:", error.response?.data || error);
        setIsAuthenticated(false);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/auth/logout", {}, { withCredentials: true });
      setIsAuthenticated(false);
      navigate("/login-patient");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="bg-blue-600 dark:bg-gray-900 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-lg font-bold">Medical Booking</h1>
        <div className="space-x-4 flex items-center">
          <Link to="/" className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
            Home
          </Link>
          <Link to="/booking" className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
            Book Appointment
          </Link>
          {/* Chatbot Link */}
          <Link to="/chatbot" className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
            Chatbot
          </Link>


          {isAuthenticated ? (
            <>
              <Link to={userRole === "doctor" ? "/dashboard-doctor" : "/dashboard-patient"} className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="relative bg-white text-blue-600 px-4 py-2 rounded transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-blue-600 before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-blue-600 after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login-doctor" className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
                Login as Doctor
              </Link>
              <Link to="/login-patient" className="relative text-white px-4 py-2 transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-white before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-white after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
                Login as Patient
              </Link>
              <Link to="/signup" className="relative bg-white text-blue-600 px-4 py-2 rounded transition duration-300 before:absolute before:left-0 before:w-0 before:h-full before:bg-blue-600 before:opacity-0 before:transition-all before:duration-300 hover:before:w-2 hover:before:opacity-100 after:absolute after:right-0 after:w-0 after:h-full after:bg-blue-600 after:opacity-0 after:transition-all after:duration-300 hover:after:w-2 hover:after:opacity-100">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
