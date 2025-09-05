import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-2xl font-bold text-blue-600">Dashboard: Manage Appointments</h1>
      </div>
    </div>
  );
};

export default Dashboard;
