import { Link, useNavigate } from "react-router-dom";
import { useClerk } from "@clerk/clerk-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { userData } = useContext(AuthContext); // ✅ FIX
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const handleSignOut = () => signOut(() => navigate("/"));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-dark-900/90 backdrop-blur border-b border-dark-600 flex items-center px-6 gap-4">
      <Link to="/" className="flex items-center gap-2 mr-6">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
          SG
        </div>
        <span className="font-bold text-white text-lg">
          Skill<span className="text-brand-400">Gap</span>Pro
        </span>
      </Link>

      <div className="flex-1" />

      {userData ? ( // ✅ FIX
        <div className="flex items-center gap-3">
          <NotificationBell />
          <button
            onClick={handleSignOut}
            className="btn-ghost text-xs px-3 py-2"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-ghost text-xs px-4 py-2">
            Login
          </Link>
          <Link to="/register" className="btn-primary text-xs px-4 py-2">
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
