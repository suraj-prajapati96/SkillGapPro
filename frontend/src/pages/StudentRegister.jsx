import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser, SignUp } from "@clerk/clerk-react";
import { studentApi } from "../api/studentApi";
import { toast } from "react-hot-toast";

const BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "Civil", "Other"];
const TARGET_ROLES = [
  "SDE",
  "Frontend Dev",
  "Backend Dev",
  "Data Analyst",
  "DevOps",
  "ML Engineer",
  "Full Stack",
];
const JOB_TYPES = ["Internship", "Full-time", "Both"];

export default function StudentRegister() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    collegeName: "",
    branch: "CSE",
    semester: 1,
    cgpa: "",
    graduationYear: 2026,
    rollNumber: "",
    targetRole: "SDE",
    openToWork: true,
    preferredJobType: "Both",
    preferredLocation: "",
    isProfilePublic: true,
    linkedinUrl: "",
    githubUrl: "",
  });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please sign up with Clerk first");
    setLoading(true);

    try {
      await studentApi.register({
        ...form,
        clerkId: user.id,
        email: user.primaryEmailAddress?.emailAddress,
        cgpa: parseFloat(form.cgpa),
      });

      toast.success("Profile created! Welcome 🎉");
      navigate("/student");
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  /* STEP 1 */
  if (step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-indigo-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="text-4xl mb-2">🎓</div>
            <h1 className="text-3xl font-bold text-gray-900">
              Student Sign Up
            </h1>
            <p className="text-gray-500 text-sm mt-1">Create your account</p>
          </div>

          <SignUp
            appearance={{
              elements: {
                card: "bg-white border border-gray-200 rounded-2xl shadow-md",
                headerTitle: "text-gray-900 font-bold",
                headerSubtitle: "text-gray-500",
                formButtonPrimary:
                  "bg-indigo-600 hover:bg-indigo-500 text-white",
                formFieldInput: "border-gray-300 rounded-xl",
                formFieldLabel: "text-gray-500",
                footerActionLink: "text-indigo-600",
              },
            }}
            afterSignUpUrl="#"
            signInUrl="/login"
          />

          <button
            onClick={() => setStep(2)}
            className="btn-primary w-full mt-4 text-sm"
          >
            Already signed up? Continue →
          </button>
        </div>
      </div>
    );
  }

  /* STEP 2 */
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-indigo-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🎓</div>
          <h1 className="text-3xl font-bold text-gray-900">
            Complete Your Profile
          </h1>
          <p className="text-gray-500 text-sm">Takes less than 2 minutes</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* PERSONAL */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">
              👤 Personal Info
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="label">Full Name *</label>
                <input
                  className="input"
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="label">Phone</label>
                <input
                  className="input"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
              </div>

              <div>
                <label className="label">City *</label>
                <input
                  className="input"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* ACADEMIC */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">🎓 Academic</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <input
                  className="input"
                  placeholder="College Name"
                  value={form.collegeName}
                  onChange={(e) => set("collegeName", e.target.value)}
                  required
                />
              </div>

              <select
                className="input"
                value={form.branch}
                onChange={(e) => set("branch", e.target.value)}
              >
                {BRANCHES.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>

              <select
                className="input"
                value={form.semester}
                onChange={(e) => set("semester", +e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <input
                className="input"
                type="number"
                placeholder="CGPA"
                value={form.cgpa}
                onChange={(e) => set("cgpa", e.target.value)}
                required
              />
              <input
                className="input"
                type="number"
                placeholder="Graduation Year"
                value={form.graduationYear}
                onChange={(e) => set("graduationYear", +e.target.value)}
              />
            </div>
          </div>

          {/* SUBMIT */}
          <button className="btn-primary w-full py-3">
            {loading ? "Creating…" : "🚀 Complete Registration"}
          </button>

          <p className="text-center text-gray-500 text-sm">
            <Link to="/login" className="text-indigo-600 hover:underline">
              Already registered? Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
