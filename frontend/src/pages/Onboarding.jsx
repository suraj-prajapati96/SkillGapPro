import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axiosInstance";

export default function Onboarding() {
  const { userData } = useContext(AuthContext);
  const dbUser = userData;

  const navigate = useNavigate();
  const [params] = useSearchParams();
  const role = params.get("role"); // ✅ GET ROLE

  const [form, setForm] = useState({
    skills: "",
    targetRole: "",
    cgpa: "",
  });
  const handleSubmit = async () => {
    try {
      if (dbUser.role === "STUDENT") {
        await api.post("/student/profile", {
          ...form,
          userId: dbUser.id,
        });
      }

      if (dbUser.role === "EMPLOYER") {
        await api.post("/employer/profile", {
          ...form,
          userId: dbUser.id,
        });
      }

      // ✅ mark complete
      await api.put(`/user/update/${dbUser.id}`, {
        role: dbUser.role,
        profileCompleted: true,
      });

      // ✅ redirect
      if (dbUser.role === "STUDENT") navigate("/student");
      if (dbUser.role === "EMPLOYER") navigate("/employer");
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="p-10 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Complete your profile ({role})</h2>

      {/* Only for student */}
      {role === "STUDENT" && (
        <>
          <input
            placeholder="Skills (React, Java)"
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            className="border p-2 mb-3 w-full"
          />

          <input
            placeholder="Target Role"
            onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
            className="border p-2 mb-3 w-full"
          />

          <input
            placeholder="CGPA"
            onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
            className="border p-2 mb-3 w-full"
          />
        </>
      )}

      <button
        onClick={handleSubmit}
        className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
      >
        Submit
      </button>
    </div>
  );
}
