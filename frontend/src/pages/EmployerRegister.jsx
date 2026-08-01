import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { employerApi } from "../api/allApis";
import { toast } from "react-hot-toast";

const SIZES = ["1-10", "11-50", "51-200", "201-500", "500+"];
const INDUSTRIES = [
  "Product",
  "Service",
  "Startup",
  "Fintech",
  "Edtech",
  "Other",
];
const ROLES_LIST = [
  "SDE",
  "Frontend Dev",
  "Backend Dev",
  "Data Analyst",
  "DevOps",
  "ML Engineer",
];
const BRANCHES = ["CSE", "IT", "ECE", "Any"];

export default function EmployerRegister() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    contactName: "",
    email: "",
    password: "",
    phone: "",
    companyName: "",
    companyWebsite: "",
    companySize: "51-200",
    industry: "Product",
    headquarters: "",
    hiringFor: [],
    rolesHiring: [],
    preferredBranches: [],
  });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const toggleArray = (key, val) => {
    setForm((p) => ({
      ...p,
      [key]: p[key].includes(val)
        ? p[key].filter((x) => x !== val)
        : [...p[key], val],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await employerApi.register({ ...form, clerkId: user?.id });
      toast.success("Company registered! Awaiting admin verification.");
      navigate("/employer");
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const CheckBox = ({ k, val, label }) => (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={form[k].includes(val)}
        onChange={() => toggleArray(k, val)}
        className="w-4 h-4 accent-indigo-600"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-indigo-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="text-4xl mb-2">🏢</div>
          <h1 className="text-3xl font-bold text-gray-900">
            Employer Registration
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Join to discover and hire top student talent
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* CONTACT */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">
              👤 Contact Info
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="label">Your Name *</label>
                <input
                  className="input"
                  placeholder="Sneha Mehra"
                  value={form.contactName}
                  onChange={(e) => set("contactName", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Work Email *</label>
                <input
                  className="input"
                  type="email"
                  placeholder="hr@company.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Phone *</label>
                <input
                  className="input"
                  placeholder="9123456789"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  required
                />
              </div>

              <div className="col-span-2">
                <label className="label">Password *</label>
                <input
                  className="input"
                  type="password"
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* COMPANY */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">
              🏢 Company Details
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="label">Company Name *</label>
                <input
                  className="input"
                  placeholder="TechCorp India"
                  value={form.companyName}
                  onChange={(e) => set("companyName", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Website</label>
                <input
                  className="input"
                  placeholder="https://techcorp.in"
                  value={form.companyWebsite}
                  onChange={(e) => set("companyWebsite", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Headquarters *</label>
                <input
                  className="input"
                  placeholder="Bangalore"
                  value={form.headquarters}
                  onChange={(e) => set("headquarters", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Company Size</label>
                <select
                  className="input"
                  value={form.companySize}
                  onChange={(e) => set("companySize", e.target.value)}
                >
                  {SIZES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Industry</label>
                <select
                  className="input"
                  value={form.industry}
                  onChange={(e) => set("industry", e.target.value)}
                >
                  {INDUSTRIES.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* HIRING */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">
              🎯 Hiring Preferences
            </h3>

            <div className="space-y-4">
              <div>
                <label className="label mb-2">Hiring For</label>
                <div className="flex gap-4">
                  <CheckBox k="hiringFor" val="Internship" label="Internship" />
                  <CheckBox k="hiringFor" val="Full-time" label="Full-time" />
                </div>
              </div>

              <div>
                <label className="label mb-2">Roles Hiring</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {ROLES_LIST.map((r) => (
                    <CheckBox key={r} k="rolesHiring" val={r} label={r} />
                  ))}
                </div>
              </div>

              <div>
                <label className="label mb-2">Preferred Branches</label>
                <div className="flex flex-wrap gap-3">
                  {BRANCHES.map((b) => (
                    <CheckBox key={b} k="preferredBranches" val={b} label={b} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-base py-3"
          >
            {loading ? "Registering…" : "🏢 Register Company"}
          </button>

          <p className="text-center text-gray-500 text-sm">
            Already registered?{" "}
            <Link to="/login" className="text-indigo-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
