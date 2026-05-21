import { Routes, Route } from "react-router-dom";
import Footer from "../components/Dashboard/Footer/Footer";
import Navbar from "../components/Dashboard/Navbar/Navbar";
import TableDashboard from "../components/Ui/TableDashboard/TableDashboard";
import FormDashboard from "../components/Ui/FormDashboard/FormDashboard";
import Sidebar from "../components/Dashboard/Sidebar/Sidebare";
import Users from "./DashbordPages/Users";
import Project from "./DashbordPages/Projects";
import HomeDashbord from "./DashbordPages/HomeDashbord";

function Dashboard() {
  return (
    <>
      <Navbar adminName="shrouk" />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomeDashbord />} />
            <Route path="/users" element={<Users />} />
            <Route path="/projects" element={<Project />} />
            <Route index element={<TableDashboard />} />
            <Route path="add" element={<FormDashboard />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Dashboard;
