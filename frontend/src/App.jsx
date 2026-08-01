import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext, useEffect } from "react";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/clerk-react";

// Pages
import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import StudentDashboard from "./pages/StudentDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import UpgradePage from "./pages/UpgradePage";
import NotFound from "./pages/NotFound";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import Onboarding from "./pages/Onboarding";
import SelectRole from "./pages/SelectRole";
import PaymentSuccess from "./pages/PaymentSuccess";
await api.post("/employer/profile", formData);

function AppContent() {
  const { userData, loading } = useContext(AuthContext); // ✅ FIXED
  const dbUser = userData;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.log("USER:", dbUser);
    console.log("PATH:", location.pathname);

    // 🔥 WAIT UNTIL USER LOADS
    if (loading) return;

    // 🔥 IF NOT LOGGED IN → let ProtectedRoute handle
    if (!dbUser) return;

    // 🔥 1. ROLE NOT SELECTED
    if (!dbUser.role && location.pathname !== "/select-role") {
      navigate("/select-role", { replace: true });
      return;
    }

    // 🔥 2. PROFILE NOT COMPLETED
    // if (
    //   dbUser.role &&
    //   !dbUser.profileCompleted &&
    //   location.pathname !== "/onboarding"
    // ) {
    //   navigate("/onboarding", { replace: true });
    //   return;
    // }

    if (!dbUser.profileCompleted) {
      navigate("/onboarding");
    }
    // 🔥 3. PREVENT GOING BACK TO ONBOARDING AFTER COMPLETION
    if (
      dbUser.profileCompleted &&
      (location.pathname === "/onboarding" ||
        location.pathname === "/select-role")
    ) {
      if (dbUser.role === "STUDENT") {
        navigate("/student", { replace: true });
      } else if (dbUser.role === "EMPLOYER") {
        navigate("/employer", { replace: true });
      }
      return;
    }

    // 🔥 4. REDIRECT FROM LANDING
    if (location.pathname === "/" && dbUser.profileCompleted) {
      if (dbUser.role === "STUDENT") {
        navigate("/student", { replace: true });
      } else if (dbUser.role === "EMPLOYER") {
        navigate("/employer", { replace: true });
      }
    }
  }, [dbUser, loading, location.pathname]);
  return (
    <>
      {/* 🔥 NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
              SG
            </div>
            <span className="font-bold text-gray-900 text-lg">
              Skill<span className="text-indigo-600">Gap</span>Pro
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn-ghost text-sm">Login</button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="btn-primary text-sm">Get Started</button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="min-h-screen">
        <Toaster position="top-right" />

        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* FLOW */}
          <Route path="/select-role" element={<SelectRole />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* DASHBOARDS */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employer/*"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYER"]}>
                <EmployerDashboard />
              </ProtectedRoute>
            }
          />

          {/* PAYMENT */}
          <Route
            path="/upgrade"
            element={
              <ProtectedRoute allowedRoles={["STUDENT"]}>
                <UpgradePage />
              </ProtectedRoute>
            }
          />

          <Route path="/payment-success" element={<PaymentSuccess />} />

          {/* FALLBACK */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

// ROOT
export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
}
