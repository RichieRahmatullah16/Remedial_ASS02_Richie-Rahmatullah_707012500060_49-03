import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Mencegah redirect sebelum status loading selesai
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-secondary font-medium animate-pulse">Memverifikasi Sesi...</div>
      </div>
    );
  }

  // Jika tidak ada user dan tidak sedang loading, baru lempar ke login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
