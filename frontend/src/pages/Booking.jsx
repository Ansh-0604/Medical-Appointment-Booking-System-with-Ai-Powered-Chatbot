import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const Booking = () => {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [patientId, setPatientId] = useState(null); // 🔥 Store patientId
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch patient session
  useEffect(() => {
    axios.get("http://localhost:5000/auth/session", { withCredentials: true })
      .then(response => {
        console.log("Session Data:", response.data);
        setPatientId(response.data.id); // 🔥 Set patientId from session
      })
      .catch(error => {
        console.error("❌ Error fetching session:", error);
        setMessage("❌ You must be logged in to book an appointment.");
      });
  }, []);

  // ✅ Fetch doctors
  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(response => {
        const doctors = response.data.filter(user => user.role === "doctor");
        setDoctors(doctors);
        setLoading(false);
      })
      .catch(error => {
        console.error("❌ Error fetching doctors:", error);
        setLoading(false);
      });
  }, []);

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    if (!patientId) {
      setMessage("❌ You must be logged in to book an appointment.");
      setSubmitting(false);
      return;
    }

    const requestData = { patientId, doctorId, date, time };
    console.log("📤 Sending request:", requestData); // Debugging

    try {
      const response = await axios.post("http://localhost:5000/appointments/book", requestData, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      console.log("✅ Backend response:", response.data);
      setMessage("✅ Appointment booked successfully!");
      setDoctorId("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error("❌ Error booking appointment:", error.response?.data || error);
      setMessage("❌ Failed to book appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Book an Appointment</h2>

        {message && <p className="text-center mb-4 text-lg text-red-600">{message}</p>}

        {loading ? (
          <p className="text-center text-gray-600">Loading doctors...</p>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-6 shadow-lg rounded-lg">
            {/* Doctor Selection */}
            <label className="block mb-2 font-semibold">Select Doctor</label>
            <select className="border p-2 w-full mb-4" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
              <option value="">Select a Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name}
                </option>
              ))}
            </select>

            {/* Date Input */}
            <label className="block mb-2 font-semibold">Select Date</label>
            <input type="date" className="border p-2 w-full mb-4" value={date} onChange={(e) => setDate(e.target.value)} required />

            {/* Time Input */}
            <label className="block mb-2 font-semibold">Select Time</label>
            <input type="time" className="border p-2 w-full mb-4" value={time} onChange={(e) => setTime(e.target.value)} required />

            {/* Submit Button */}
            <button
              type="submit"
              className={`bg-blue-500 text-white px-4 py-2 rounded-lg w-full ${
                submitting || !doctorId || !date || !time ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={submitting || !doctorId || !date || !time}
            >
              {submitting ? "Booking..." : "Book Now"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Booking;
