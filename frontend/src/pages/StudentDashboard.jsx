import { useState, useEffect, useContext } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { assessmentApi } from "../api/allApis";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";

import Overview from "./Overview";
import AssessmentView from "./AssessmentView";
import GapsView from "./GapsView";
import JobsView from "./JobsView";
import ProfileView from "./ProfileView";
import { getProfileCompletion } from "../utils/profileCompletion";

// ✅ NEW IMPORT

export default function StudentDashboard() {
  const navigate = useNavigate();

  // ✅ FIX CONTEXT
  const { userData, loading: authLoading } = useContext(AuthContext);
  const dbUser = userData;

  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH ASSESSMENT
  // useEffect(() => {
  //   if (!dbUser?.id) return;

  //   assessmentApi
  //     .getLatestAssessment(dbUser.id)
  //     .then((res) => setAssessment(res.data))
  //     .catch(() => toast.error("Failed to load assessment"))
  //     .finally(() => setLoading(false));
  // }, [dbUser?.id]);

  // ✅ LOADING STATES
  if (authLoading) return <LoadingSpinner fullscreen />;

  if (!dbUser) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Syncing user... please wait
      </div>
    );
  }

  useEffect(() => {
    if (!dbUser?.id) return;

    // 🔥 FIX: Check if function exists
    if (assessmentApi?.getLatestAssessment) {
      assessmentApi
        .getLatestAssessment(dbUser.id)
        .then((res) => setAssessment(res.data))
        .catch(() => toast.error("Failed to load assessment"))
        .finally(() => setLoading(false));
    } else {
      console.warn("⚠️ getLatestAssessment API not found");

      // fallback to prevent crash
      setAssessment(null);
      setLoading(false);
    }
  }, [dbUser?.id]);
  if (loading) return <LoadingSpinner fullscreen />;

  // ✅ PROFILE COMPLETION
  const handleCompleteProfile = () => {
    if (completion === 100) {
      console.log("Profile already complete");
      return;
    }

    if (!dbUser?.role) {
      navigate("/select-role");
      return;
    }

    navigate("/onboarding");
  };
  // ✅ PROFILE COMPLETION (FIX)
  const completion = dbUser ? getProfileCompletion(dbUser) : 0;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-64 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* HEADER */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back 👋
              </h1>
              <p className="text-gray-500 text-sm">
                Track your progress and improve your skills
              </p>
            </div>

            {dbUser?.isPro ? (
              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                ⚡ PRO USER
              </span>
            ) : (
              <button
                onClick={() => navigate("/upgrade")}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
              >
                Upgrade 🚀
              </button>
            )}
          </div>

          {/* ✅ PROFILE COMPLETION BAR */}
          {completion < 100 && (
            <div className="bg-yellow-100 border border-yellow-300 p-4 rounded-xl mb-6">
              <p className="text-sm font-semibold mb-2">
                Profile Completion: {completion}%
              </p>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${completion}%` }}
                />
              </div>

              <button
                onClick={handleCompleteProfile}
                className="mt-3 text-indigo-600 text-sm font-semibold"
              >
                Complete your profile →
              </button>
            </div>
          )}

          {/* FREE USER BANNER */}
          {!dbUser?.isPro && (
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-xl mb-6 shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">
                    🚀 Unlock PRO Features
                  </p>
                  <p className="text-xs opacity-90">
                    Unlimited assessments, roadmap & analytics
                  </p>
                </div>

                <button
                  onClick={() => navigate("/upgrade")}
                  className="bg-white text-indigo-600 px-3 py-1 rounded-md text-sm font-semibold"
                >
                  Upgrade
                </button>
              </div>
            </div>
          )}

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Assessments</p>
              <p className="text-xl font-bold text-gray-900">
                {dbUser?.isPro ? "Unlimited" : "1 / month"}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Skill Score</p>
              <p className="text-xl font-bold text-indigo-600">
                {assessment?.score || "—"}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <p className="text-sm text-gray-500">Plan</p>
              <p className="text-xl font-bold">
                {dbUser?.isPro ? "🚀 PRO Active" : "Free Plan"}
              </p>
            </div>
          </div>

          {/* ROUTES */}
          <div className="bg-white rounded-xl border shadow-sm p-4">
            <Routes>
              <Route index element={<Overview dbUser={dbUser} />} />
              <Route path="assessment" element={<AssessmentView />} />
              <Route path="gaps" element={<GapsView />} />

              {/* 🔒 PRO LOCK */}
              <Route
                path="roadmap"
                element={
                  dbUser?.isPro ? (
                    <GapsView />
                  ) : (
                    <div className="text-center py-10">
                      <h2 className="text-lg font-semibold mb-2">
                        🔒 PRO Feature
                      </h2>
                      <p className="text-gray-500 mb-4">
                        Upgrade to access roadmap
                      </p>
                      <button
                        onClick={() => navigate("/upgrade")}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                      >
                        Upgrade Now 🚀
                      </button>
                    </div>
                  )
                }
              />

              <Route path="jobs" element={<JobsView />} />
              <Route path="profile" element={<ProfileView dbUser={dbUser} />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}
