import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../firebase/AuthContext";

const ProtectedRoute: React.FC = () => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium text-sm">Verifying administrator session...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/adminpanel/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
