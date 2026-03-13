import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/private/AdminDashboard';
import FarmerDashboard from './pages/private/FarmerDashboard';
import Projects from './pages/private/Projects';
import Messaging from './pages/private/Messaging';
import Employees from './pages/private/Employees';
import Account from './pages/private/Account';
import Weather from './pages/private/Weather';
import News from './pages/private/News';
import Payments from './pages/private/Payments';
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Project sub-pages
import ProjectLayout from './pages/private/project/ProjectLayout';
import ProjectDashboard from './pages/private/project/ProjectDashboard';
import ProjectProduction from './pages/private/project/ProjectProduction';
import ProjectEmployees from './pages/private/project/ProjectEmployees';
import ProjectTransactions from './pages/private/project/ProjectTransactions';
import ProjectExtraTransactions from './pages/private/project/ProjectExtraTransactions';
import ProjectMonitoring from './pages/private/project/ProjectMonitoring';

// Admin sub-pages
import AdminFarmers from './pages/private/admin/AdminFarmers';
import AdminProjects from './pages/private/admin/AdminProjects';
import AdminTeam from './pages/private/admin/AdminTeam';
import AdminPayments from './pages/private/admin/AdminPayments';

function App() {
  const userRole = localStorage.getItem('userRole') || 'farmer';

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/admin/farmers" element={<AdminFarmers />} />
          <Route path="/dashboard/admin/projects" element={<AdminProjects />} />
          <Route path="/dashboard/admin/team" element={<AdminTeam />} />
          <Route path="/dashboard/admin/payments" element={<AdminPayments />} />
          <Route path="/dashboard/farmer" element={<FarmerDashboard />} />
          <Route
            path="/dashboard"
            element={<Navigate to={userRole === 'admin' ? "/dashboard/admin" : "/dashboard/farmer"} replace />}
          />
          <Route path="/dashboard/projects" element={<Projects />} />
          <Route path="/dashboard/messages" element={<Messaging />} />
          <Route path="/dashboard/employees" element={<Employees />} />
          <Route path="/dashboard/account" element={<Account />} />
          <Route path="/dashboard/weather" element={<Weather />} />
          <Route path="/dashboard/news" element={<News />} />
          <Route path="/dashboard/payments" element={<Payments />} />

          {/* Project Dashboard (nested inside DashboardLayout) */}
          <Route path="/dashboard/projects/:projectId" element={<ProjectLayout />}>
            <Route index element={<ProjectDashboard />} />
            <Route path="production" element={<ProjectProduction />} />
            <Route path="employees" element={<ProjectEmployees />} />
            <Route path="transactions" element={<ProjectTransactions />} />
            <Route path="extra" element={<ProjectExtraTransactions />} />
            <Route path="monitoring" element={<ProjectMonitoring />} />
          </Route>

          <Route path="/dashboard/*" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
