import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axiosInstance";

export default function SelectRole() {
  const navigate = useNavigate();
  const { userData, setUserData } = useContext(AuthContext);

  const dbUser = userData;

  const handleRoleSelect = async (selectedRole) => {
    try {
      const res = await api.put(`/user/update/${dbUser.id}`, {
        role: selectedRole,
        profileCompleted: false, // ✅ FIXED
      });

      setUserData(res.data);

      navigate("/onboarding");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-50">
      <h2 className="text-2xl font-bold">Choose your role</h2>

      <div className="flex gap-6">
        <button
          onClick={() => handleRoleSelect("STUDENT")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Student
        </button>

        <button
          onClick={() => handleRoleSelect("EMPLOYER")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Employer
        </button>
      </div>
    </div>
  );
}
