import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './assets/styles/global.css';
import './assets/styles/utilities.css';
import './assets/styles/animations.css';
import './assets/styles/components.css';
import DashboardLayout from './components/layout/DashboardLayout';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Lazy load pages for performance
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Laporan = React.lazy(() => import('./pages/Laporan'));
const TambahLaporan = React.lazy(() => import('./pages/TambahLaporan'));
const EditLaporan = React.lazy(() => import('./pages/EditLaporan'));
const DetailLaporan = React.lazy(() => import('./pages/DetailLaporan'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <React.Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes wrapped with DashboardLayout and ProtectedRoute */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/laporan" element={<ProtectedRoute><DashboardLayout><Laporan /></DashboardLayout></ProtectedRoute>} />
            <Route path="/laporan/tambah" element={<ProtectedRoute><DashboardLayout><TambahLaporan /></DashboardLayout></ProtectedRoute>} />
            <Route path="/laporan/edit/:id" element={<ProtectedRoute><DashboardLayout><EditLaporan /></DashboardLayout></ProtectedRoute>} />
            <Route path="/laporan/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailLaporan /></DashboardLayout></ProtectedRoute>} />
            
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </React.Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;
