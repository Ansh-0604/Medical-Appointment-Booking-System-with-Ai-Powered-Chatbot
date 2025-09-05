import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

const DashboardPatient = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/auth/me", { withCredentials: true })
      .then(response => {
        if (response.data.user) {
          setPatient(response.data.user);
        }
      })
      .catch(error => console.error("Error fetching user:", error));
  }, []);

  useEffect(() => {
    if (patient?.id) {
      axios.get(`http://localhost:5000/appointments/patient/${patient.id}`, { withCredentials: true })
        .then(response => setAppointments(response.data))
        .catch(error => console.error("Error fetching appointments:", error));

      axios.get(`http://localhost:5000/prescriptions/patient/${patient.id}`, { withCredentials: true })
        .then(response => setPrescriptions(response.data))
        .catch(error => console.error("Error fetching prescriptions:", error));
    }
  }, [patient]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold text-blue-600">Patient Dashboard</h1>
        
        <h2 className="text-xl mt-4">Your Appointments</h2>
        <div className="mt-4 bg-white p-4 rounded shadow">
          {appointments.length === 0 ? (
            <p>No appointments booked yet.</p>
          ) : (
            appointments.map((appointment) => (
              <div key={appointment._id} className="border p-4 my-4 rounded shadow">
                <p><strong>Doctor:</strong> {appointment.doctorId.name} ({appointment.doctorId.email})</p>
                <p><strong>Date:</strong> {appointment.date}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
                <p><strong>Status:</strong> 
                  <span className={appointment.status === "approved" ? "text-green-600" : "text-red-600"}>
                    {appointment.status}
                  </span>
                </p>
              </div>
            ))
          )}
        </div>

        {/* ✅ View Prescriptions Section */}
        <h2 className="text-xl mt-6">Your Prescriptions</h2>
        <div className="mt-4 bg-white p-4 rounded shadow">
          {prescriptions.length === 0 ? (
            <p>No prescriptions available.</p>
          ) : (
            prescriptions.map((prescription) => (
              <div key={prescription._id} className="border p-4 my-4 rounded shadow">
                <p><strong>Doctor:</strong> {prescription.doctorId.name} ({prescription.doctorId.email})</p>
                <p><strong>Medication:</strong> {prescription.medication}</p>
                <p><strong>Dosage:</strong> {prescription.dosage}</p>
                <p><strong>Instructions:</strong> {prescription.instructions}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPatient;
