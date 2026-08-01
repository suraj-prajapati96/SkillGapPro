import { Link, useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

export default function LandingPage() {
  const navigate = useNavigate();
  const { isSignedIn } = useUser();

  const handleGetStarted = () => {
    if (!isSignedIn) {
      navigate("/login"); // or open Clerk modal
    } else {
      navigate("/select-role"); // after login
    }
  };

  // ❌ OLD CODE (KEEPED BUT COMMENTED)
  // const handleRoleClick = (role) => {
  //   if (!isSignedIn) {
  //     navigate(`/register?role=${role}`);
  //   } else {
  //     navigate(`/onboarding?role=${role}`);
  //   }
  // };

  return (
    <div className="bg-gradient-to-br from-white via-gray-50 to-indigo-50 text-gray-900">
      {/* HERO */}
      <section className="px-8 py-20 flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto">
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Bridge Your <span className="text-gradient">Skill Gap</span> 🚀
          </h2>

          <p className="text-gray-600 mt-4 text-lg max-w-xl">
            Analyze your skills, discover gaps, and follow a personalized
            roadmap to land your dream job.
          </p>

          <div className="mt-6 flex gap-4">
            <Link
              to="/register"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-500 shadow-md"
            >
              Start Free
            </Link>

            <Link
              to="/login"
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
          <p className="text-sm text-gray-500 mb-2">Dashboard Preview</p>
          <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg"></div>
        </div>
      </section>

      {/* 🔥 ROLE CARDS (NOW SAFE — JUST REDIRECT TO REGISTER) */}
      <section className="px-8 py-16 text-center">
        <h3 className="text-2xl font-bold mb-10">
          Choose your role to get started
        </h3>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {/* STUDENT */}
          <div
            onClick={handleGetStarted} // ✅ FIXED
            className="bg-white p-6 rounded-xl border shadow-md cursor-pointer hover:shadow-lg transition w-72"
          >
            <h4 className="text-lg font-semibold">Student</h4>
            <p className="text-gray-500 text-sm mt-2">
              Assess skills & get hired
            </p>
          </div>

          {/* EMPLOYER */}
          <div
            onClick={handleGetStarted} // ✅ FIXED
            className="bg-white p-6 rounded-xl border shadow-md cursor-pointer hover:shadow-lg transition w-72"
          >
            <h4 className="text-lg font-semibold">Employer</h4>
            <p className="text-gray-500 text-sm mt-2">Hire top talent</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-20 text-center">
        <h3 className="text-3xl font-bold mb-4">
          Start Your Career Transformation 🚀
        </h3>
        <button
          onClick={handleGetStarted}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-500 shadow-md"
        >
          Start Free
        </button>
      </section>

      {/* FOOTER */}
      <footer className="px-8 py-6 border-t text-center text-gray-500 text-sm">
        © 2026 SkillGapPro. All rights reserved.
      </footer>
    </div>
  );
}
