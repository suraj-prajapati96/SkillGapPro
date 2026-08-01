import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useUser } from "@clerk/clerk-react";
import LoadingSpinner from "./LoadingSpinner";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { userData, loading } = useContext(AuthContext);
  const { isLoaded, isSignedIn } = useUser();

  // 🔥 Wait for Clerk FIRST
  if (!isLoaded) {
    return <LoadingSpinner fullscreen />;
  }

  // 🔥 Not signed in
  if (!isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  // 🔥 Wait for DB sync
  if (loading) {
    return <LoadingSpinner fullscreen />;
  }

  // 🔥 If DB user not found
  if (!userData) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-700">
        ⚠️ Syncing user... please wait or refresh
      </div>
    );
  }

  // 🔥 Role check
  if (allowedRoles && !allowedRoles.includes(userData.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
