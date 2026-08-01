// import { NavLink, useNavigate } from "react-router-dom";
// import { useClerk } from "@clerk/clerk-react";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// const STUDENT_LINKS = [
//   { to: "/student", icon: "🎯", label: "Dashboard" },
//   { to: "/student/assessment", icon: "📊", label: "Assessment" },
//   { to: "/student/gaps", icon: "📉", label: "Skill Gaps" },
//   { to: "/student/roadmap", icon: "🗺️", label: "Roadmap" },
//   { to: "/student/jobs", icon: "💼", label: "Jobs" },
//   { to: "/student/profile", icon: "👤", label: "Profile" },
//   { to: "/upgrade", icon: "⚡", label: "Upgrade Pro" },
// ];

// const ADMIN_LINKS = [
//   { to: "/admin", icon: "📊", label: "Dashboard" },
//   { to: "/admin/students", icon: "🎓", label: "Students" },
//   { to: "/admin/employers", icon: "🏢", label: "Employers" },
//   { to: "/admin/skills", icon: "🔧", label: "Skills" },
//   { to: "/admin/roles", icon: "🗂️", label: "Job Roles" },
//   { to: "/admin/payments", icon: "💳", label: "Payments" },
// ];

// const EMPLOYER_LINKS = [
//   { to: "/employer", icon: "📊", label: "Dashboard" },
//   { to: "/employer/jobs", icon: "💼", label: "Job Posts" },
//   { to: "/employer/talent", icon: "🔍", label: "Talent Pool" },
//   { to: "/employer/shortlist", icon: "⭐", label: "Shortlists" },
//   { to: "/employer/analytics", icon: "📈", label: "Analytics" },
//   { to: "/employer/profile", icon: "🏢", label: "Company" },
// ];

// export default function Sidebar() {
//   const { userData } = useContext(AuthContext);
//   const { signOut } = useClerk();
//   const navigate = useNavigate();

//   const role = userData?.role;

//   const links =
//     role === "ADMIN"
//       ? ADMIN_LINKS
//       : role === "EMPLOYER"
//         ? EMPLOYER_LINKS
//         : STUDENT_LINKS;

//   const roleColor =
//     role === "ADMIN"
//       ? "text-purple-400"
//       : role === "EMPLOYER"
//         ? "text-emerald-400"
//         : "text-brand-400";

//   const roleBg =
//     role === "ADMIN"
//       ? "bg-purple-900/30"
//       : role === "EMPLOYER"
//         ? "bg-emerald-900/30"
//         : "bg-brand-900/30";

//   return (
//     <aside className="fixed left-0 top-0 h-full w-64 bg-dark-800 border-r border-dark-600 flex flex-col z-40">
//       {/* Logo */}
//       <div className="h-16 flex items-center px-6 border-b border-dark-600 gap-2">
//         <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">
//           SG
//         </div>
//         <span className="font-bold text-white text-lg">
//           Skill<span className="text-brand-400">Gap</span>Pro
//         </span>
//       </div>

//       {/* User Card */}
//       {userData && (
//         <div className="mx-4 mt-4 p-3 bg-dark-700 rounded-xl border border-dark-500">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-full bg-brand-700 flex items-center justify-center text-white font-bold">
//               {(userData.fullName || "U").charAt(0).toUpperCase()}
//             </div>

//             <div className="min-w-0">
//               <p className="text-sm font-semibold text-white truncate">
//                 {userData.fullName}
//               </p>

//               <span
//                 className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roleBg} ${roleColor}`}
//               >
//                 {role}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Links */}
//       <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
//         {links.map(({ to, icon, label }) => (
//           <NavLink
//             key={to}
//             to={to}
//             end
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition ${
//                 isActive
//                   ? "bg-brand-600 text-white"
//                   : "text-gray-300 hover:bg-dark-700 hover:text-white"
//               }`
//             }
//           >
//             <span>{icon}</span>
//             <span>{label}</span>
//           </NavLink>
//         ))}
//       </nav>

//       {/* Sign Out */}
//       <div className="p-4 border-t border-dark-600">
//         <button
//           onClick={() => signOut(() => navigate("/"))}
//           className="flex items-center gap-3 px-4 py-2 w-full rounded-lg text-sm text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition"
//         >
//           <span>🚪</span>
//           <span>Sign Out</span>
//         </button>
//       </div>
//     </aside>
//   );
// }

import { NavLink, useNavigate } from "react-router-dom";
import { useClerk } from "@clerk/clerk-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const STUDENT_LINKS = [
  { to: "/student", icon: "🎯", label: "Dashboard" },
  { to: "/student/assessment", icon: "📊", label: "Assessment" },
  { to: "/student/gaps", icon: "📉", label: "Skill Gaps" },
  { to: "/student/roadmap", icon: "🗺️", label: "Roadmap", pro: true }, // 🔥 PRO
  { to: "/student/jobs", icon: "💼", label: "Jobs" },
  { to: "/student/profile", icon: "👤", label: "Profile" },
  { to: "/upgrade", icon: "⚡", label: "Upgrade Pro" },
];

const ADMIN_LINKS = [
  { to: "/admin", icon: "📊", label: "Dashboard" },
  { to: "/admin/students", icon: "🎓", label: "Students" },
  { to: "/admin/employers", icon: "🏢", label: "Employers" },
  { to: "/admin/skills", icon: "🔧", label: "Skills" },
  { to: "/admin/roles", icon: "🗂️", label: "Job Roles" },
  { to: "/admin/payments", icon: "💳", label: "Payments" },
];

const EMPLOYER_LINKS = [
  { to: "/employer", icon: "📊", label: "Dashboard" },
  { to: "/employer/jobs", icon: "💼", label: "Job Posts" },
  { to: "/employer/talent", icon: "🔍", label: "Talent Pool" },
  { to: "/employer/shortlist", icon: "⭐", label: "Shortlists" },
  { to: "/employer/analytics", icon: "📈", label: "Analytics" },
  { to: "/employer/profile", icon: "🏢", label: "Company" },
];

export default function Sidebar() {
  const { userData } = useContext(AuthContext);
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const role = userData?.role;
  const isPro = userData?.isPro;

  const links =
    role === "ADMIN"
      ? ADMIN_LINKS
      : role === "EMPLOYER"
        ? EMPLOYER_LINKS
        : STUDENT_LINKS;

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col z-40 shadow-sm">
      {/* LOGO */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200 gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
          SG
        </div>
        <span className="font-bold text-gray-900 text-lg">
          Skill<span className="text-indigo-600">Gap</span>Pro
        </span>
      </div>

      {/* USER CARD */}
      {userData && (
        <div className="mx-4 mt-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              {(userData.fullName || "U").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {userData.fullName}
              </p>

              <div className="flex gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                  {role}
                </span>

                {/* 🔥 PRO BADGE */}
                {isPro && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-600 font-semibold">
                    ⚡ PRO
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NAV LINKS */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map(({ to, icon, label, pro }) => {
          const locked = pro && !isPro;

          return (
            <NavLink
              key={to}
              to={locked ? "/upgrade" : to} // 🔥 redirect if locked
              end
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <div className="flex items-center gap-3">
                <span>{icon}</span>
                <span>{label}</span>
              </div>

              {/* 🔒 LOCK ICON */}
              {locked && (
                <span className="text-xs text-red-400 font-bold">🔒</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* SIGN OUT */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={() => signOut(() => navigate("/"))}
          className="flex items-center gap-3 px-4 py-2 w-full rounded-lg text-sm text-gray-600 hover:bg-red-100 hover:text-red-600 transition"
        >
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
