import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h2 className="text-xl font-semibold">Choose your role to get started</h2>

      {/* STUDENT */}
      <div
        onClick={() => navigate("/sign-up?role=STUDENT")}
        className="card cursor-pointer"
      >
        <h3 className="text-lg font-bold">Student</h3>
        <p>Assess skills & get hired</p>
      </div>

      {/* EMPLOYER */}
      <div
        onClick={() => navigate("/sign-up?role=EMPLOYER")}
        className="card cursor-pointer"
      >
        <h3 className="text-lg font-bold">Employer</h3>
        <p>Hire top talent</p>
      </div>

      {/* ❌ NO ADMIN HERE */}
    </div>
  );
}
