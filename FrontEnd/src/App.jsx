import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import AboutUs from './components/AboutUs'; 
import { ToastContainer } from 'react-toastify';
import ReporterDashboard from './components/ReporterDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import VolunteerDashboard from './components/VolunteerDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import ComplaintTracking from './components/ComplaintTracking';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/reporter-dashboard" element={<ProtectedRoute><ReporterDashboard /></ProtectedRoute>} />
        <Route path="/manager-dashboard" element={<ProtectedRoute><ManagerDashboard /></ProtectedRoute>} />
        <Route path="/volunteer-dashboard" element={<ProtectedRoute><VolunteerDashboard /></ProtectedRoute>} />
        <Route path="/track/:token" element={<ComplaintTracking />} />
      </Routes>
       <ToastContainer position="top-center" />
    </>
  );
}
