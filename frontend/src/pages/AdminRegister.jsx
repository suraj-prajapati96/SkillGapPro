import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { adminApi } from "../api/allApis";
import { toast } from "react-hot-toast";

export default function AdminRegister() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    adminCode: "",
  });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  // ✅ SAFE ERROR HANDLER
  const getErrorMessage = (err) => {
    if (typeof err.response?.data === "string") return err.response.data;
    if (err.response?.data?.message) return err.response.data.message;
    if (err.response?.data?.error) return err.response.data.error;
    return "Invalid admin code or email taken";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminApi.register({ ...form, clerkId: user?.id });
      toast.success("Admin account created!");
      navigate("/admin");
    } catch (err) {
      toast.error(getErrorMessage(err)); // ✅ FIXED HERE
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🔧</div>
          <h1 className="text-2xl font-black text-white">Admin Registration</h1>
          <p className="text-slate-400 text-sm mt-1">
            Platform admin access — requires secret code
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          <div>
            <label className="label">Full Name</label>
            <input
              className="input"
              placeholder="Platform Admin"
              value={form.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              placeholder="admin@skillgappro.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              placeholder="Strong password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">Admin Secret Code *</label>
            <input
              className="input"
              placeholder="SGP_ADMIN_2026"
              value={form.adminCode}
              onChange={(e) => set("adminCode", e.target.value)}
              required
            />
            <p className="text-xs text-slate-500 mt-1">
              Contact the platform owner for this code
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Verifying…" : "🔧 Create Admin Account"}
          </button>

          <p className="text-center text-slate-500 text-sm">
            <Link to="/login" className="text-brand-400 hover:text-brand-300">
              Already registered? Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
