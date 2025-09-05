import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

const DashboardDoctor = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [prescription, setPrescription] = useState({
    patientId: "",
    medication: "",
    dosage: "",
    instructions: "",
  });

  useEffect(() => {
    axios.get("http://localhost:5000/auth/me", { withCredentials: true })
      .then(response => {
        if (response.data.user && response.data.user.role === "doctor") {
          setDoctor(response.data.user);
        }
      })
      .catch(error => console.error("Error fetching user:", error));
  }, []);

  useEffect(() => {
    if (doctor?.id) {
      axios.get(`http://localhost:5000/appointments/doctor/${doctor.id}`, { withCredentials: true })
        .then(response => setAppointments(response.data))
        .catch(error => console.error("Error fetching appointments:", error));
    }
  }, [doctor]);

  const handlePrescriptionSubmit = (e, patientId) => {
    e.preventDefault();
    axios.post("http://localhost:5000/prescriptions/add", 
      { ...prescription, doctorId: doctor.id, patientId },
      { withCredentials: true }
    )
    .then(response => {
      alert("Prescription added successfully!");
      setPrescription({ patientId: "", medication: "", dosage: "", instructions: "" });
    })
    .catch(error => console.error("Error adding prescription:", error));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold text-blue-600">Doctor Dashboard</h1>
        <h2 className="text-xl mt-4">Manage Appointments</h2>

        <div className="mt-4 bg-white p-4 rounded shadow">
          {appointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            appointments.map((appointment) => (
              <div key={appointment._id} className="border p-4 my-4 rounded shadow">
                <p><strong>Patient:</strong> {appointment.patientId.name} ({appointment.patientId.email})</p>
                <p><strong>Date:</strong> {appointment.date}</p>
                <p><strong>Time:</strong> {appointment.time}</p>
                <p><strong>Status:</strong> 
                  <span className={appointment.status === "approved" ? "text-green-600" : "text-red-600"}>
                    {appointment.status}
                  </span>
                </p>

                {/* ✅ Prescription Form */}
                <form onSubmit={(e) => handlePrescriptionSubmit(e, appointment.patientId._id)} className="mt-4">
                  <input type="text" placeholder="Medication" required 
                    value={prescription.medication} 
                    onChange={(e) => setPrescription({ ...prescription, medication: e.target.value })} 
                    className="border p-2 rounded w-full mb-2" 
                  />
                  <input type="text" placeholder="Dosage" required 
                    value={prescription.dosage} 
                    onChange={(e) => setPrescription({ ...prescription, dosage: e.target.value })} 
                    className="border p-2 rounded w-full mb-2" 
                  />
                  <textarea placeholder="Instructions" required 
                    value={prescription.instructions} 
                    onChange={(e) => setPrescription({ ...prescription, instructions: e.target.value })} 
                    className="border p-2 rounded w-full mb-2"
                  ></textarea>
                  <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded">
                    Add Prescription
                  </button>
                </form>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardDoctor;
