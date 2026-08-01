import BadgePill from "./BadgePill";

export default function StudentProfileCard({
  student,
  matchPercent,
  onShortlist,
  shortlisted,
}) {
  if (!student) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      {/* TOP SECTION */}
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
          {(student.fullName || "U").charAt(0).toUpperCase()}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm truncate">
            {student.fullName}
          </p>

          <p className="text-xs text-gray-500 truncate">
            {student.collegeName}
          </p>

          <p className="text-xs text-gray-400">
            {student.city} · CGPA {student.cgpa}
          </p>
        </div>

        {/* Match % */}
        {matchPercent !== undefined && (
          <div
            className={`text-xs font-bold px-2 py-1 rounded-lg ${
              matchPercent >= 80
                ? "bg-emerald-100 text-emerald-600"
                : matchPercent >= 60
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
            }`}
          >
            {matchPercent}%
          </div>
        )}
      </div>

      {/* BADGES */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="badge-blue">{student.branch}</span>
        <span className="badge-purple">{student.targetRole}</span>

        {student.preferredJobType && (
          <span className="badge-green">{student.preferredJobType}</span>
        )}

        {student.isPro && <span className="badge-purple">⚡ Pro</span>}
      </div>

      {/* LINKS */}
      <div className="flex gap-3 flex-wrap text-xs text-gray-500 mb-3">
        {student.linkedinUrl && (
          <a
            href={student.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            LinkedIn
          </a>
        )}

        {student.githubUrl && (
          <a
            href={student.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            GitHub
          </a>
        )}

        {student.resumeUrl && (
          <a
            href={student.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-600 hover:underline"
          >
            📄 Resume
          </a>
        )}
      </div>

      {/* BUTTON */}
      {onShortlist && (
        <button
          onClick={() => onShortlist(student)}
          disabled={shortlisted}
          className={
            shortlisted
              ? "btn-ghost w-full opacity-50 cursor-not-allowed text-xs"
              : "btn-primary w-full text-xs"
          }
        >
          {shortlisted ? "✓ Shortlisted" : "⭐ Shortlist"}
        </button>
      )}
    </div>
  );
}
