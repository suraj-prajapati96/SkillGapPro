import { Routes, Route } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";

import { AuthContext } from "../context/AuthContext";
import { employerApi } from "../api/allApis";

// Components
import EmployerOverview from "./EmployerOverview";
import EmployerJobs from "./EmployerJobs";
import TalentPool from "./TalentPool";
import Shortlists from "./Shortlists";
import Analytics from "./Analytics";
import EmployerProfile from "./EmployerProfile";

export default function EmployerDashboard() {
  const { userData, loading: authLoading } = useContext(AuthContext);
  const dbUser = userData;

  const [jobs, setJobs] = useState([]);
  const [shortlists, setShortlists] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch data
  useEffect(() => {
    if (!dbUser?.id) return;

    setLoading(true);

    Promise.allSettled([
      employerApi.getJobs(dbUser.id),
      employerApi.getShortlists(dbUser.id),
    ])
      .then(([jobsRes, shortlistRes]) => {
        if (jobsRes.status === "fulfilled") {
          setJobs(jobsRes.value?.data || []);
        }

        if (shortlistRes.status === "fulfilled") {
          setShortlists(shortlistRes.value?.data || []);
        }
      })
      .catch(() => toast.error("Failed to load data"))
      .finally(() => setLoading(false));
  }, [dbUser?.id]);

  // 🔥 Auth loading
  if (authLoading) {
    return <LoadingSpinner fullscreen />;
  }

  // 🔥 Not logged in
  if (!dbUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 text-gray-700 text-lg font-semibold">
        🚀 Please login to continue
      </div>
    );
  }

  // 🔥 Data loading
  if (loading) {
    return <LoadingSpinner fullscreen />;
  }

  const shared = { dbUser, jobs, setJobs, shortlists, setShortlists };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* 🔥 HEADER */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back 👋
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {dbUser.companyName || "Your Company"}
              </p>
            </div>

            {/* Status Badge */}
            <div
              className={`text-xs px-3 py-1 rounded-full font-semibold border ${
                dbUser.isVerified
                  ? "bg-emerald-100 text-emerald-600 border-emerald-200"
                  : "bg-yellow-100 text-yellow-600 border-yellow-200"
              }`}
            >
              {dbUser.isVerified ? "✔ Verified" : "⏳ Pending"}
            </div>
          </div>

          {/* 🔥 STATS */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Jobs Posted</p>
              <p className="text-xl font-bold">{jobs.length}</p>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Shortlisted</p>
              <p className="text-xl font-bold text-indigo-600">
                {shortlists.length}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Status</p>
              <p className="text-lg font-semibold">
                {dbUser.isVerified ? "Active 🚀" : "Pending ⏳"}
              </p>
            </div>
          </div>

          {/* 🔥 ROUTES CONTENT */}
          <div className="bg-white rounded-xl border shadow-sm p-4">
            <Routes>
              <Route index element={<EmployerOverview {...shared} />} />
              <Route path="jobs" element={<EmployerJobs {...shared} />} />
              <Route path="talent" element={<TalentPool {...shared} />} />
              <Route path="shortlist" element={<Shortlists {...shared} />} />
              <Route
                path="analytics"
                element={<Analytics jobs={jobs} shortlists={shortlists} />}
              />
              <Route
                path="profile"
                element={<EmployerProfile dbUser={dbUser} />}
              />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}
