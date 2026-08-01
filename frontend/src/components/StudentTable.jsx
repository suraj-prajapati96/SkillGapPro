// StudentTable.jsx
import BadgePill from "./BadgePill";
import { fmtDate } from "../utils/utils";

export default function StudentTable({ students = [], onDelete, onView }) {
  if (!students.length)
    return (
      <div className="text-center py-12 text-slate-500">No students found</div>
    );
  return (
    <div className="overflow-x-auto rounded-xl border border-dark-600">
      <table className="w-full">
        <thead className="bg-dark-700">
          <tr>
            {[
              "Name",
              "Branch",
              "Target Role",
              "CGPA",
              "Status",
              "Joined",
              "Actions",
            ].map((h) => (
              <th key={h} className="table-head">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="hover:bg-dark-700/50 transition-colors">
              <td className="table-cell">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {(s.fullName || "U").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {s.fullName}
                    </p>
                    <p className="text-xs text-slate-500">{s.email}</p>
                  </div>
                </div>
              </td>
              <td className="table-cell">{s.branch}</td>
              <td className="table-cell font-mono text-xs">{s.targetRole}</td>
              <td className="table-cell">
                <span
                  className={
                    s.cgpa >= 8
                      ? "text-emerald-400"
                      : s.cgpa >= 6
                        ? "text-yellow-400"
                        : "text-red-400"
                  }
                >
                  {s.cgpa}
                </span>
              </td>
              <td className="table-cell">
                {s.isPro ? (
                  <span className="badge-purple">⚡ Pro</span>
                ) : (
                  <span className="badge-blue">Free</span>
                )}
              </td>
              <td className="table-cell text-xs">{fmtDate(s.createdAt)}</td>
              <td className="table-cell">
                <div className="flex gap-2">
                  {onView && (
                    <button
                      onClick={() => onView(s)}
                      className="text-xs text-brand-400 hover:text-brand-300"
                    >
                      View
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(s)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
