export default function ProgressTracker({ readiness = 0, streakCount = 0, assessmentCount = 0 }) {
  const ring = readiness >= 80 ? 'stroke-emerald-400' : readiness >= 50 ? 'stroke-yellow-400' : 'stroke-red-400'
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (readiness / 100) * circumference

  return (
    <div className="card flex flex-col items-center gap-4">
      <h3 className="section-title text-center">Overall Readiness</h3>

      {/* Ring */}
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#1e2640" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="45" fill="none" strokeWidth="8"
            strokeLinecap="round" strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${ring} transition-all duration-1000`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white">{readiness}%</span>
          <span className="text-[10px] text-slate-400">Ready</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="text-center bg-dark-700 rounded-xl p-3">
          <p className="text-xl font-black text-yellow-400">🔥 {streakCount}</p>
          <p className="text-xs text-slate-400 mt-0.5">Day Streak</p>
        </div>
        <div className="text-center bg-dark-700 rounded-xl p-3">
          <p className="text-xl font-black text-brand-400">{assessmentCount}</p>
          <p className="text-xs text-slate-400 mt-0.5">Assessments</p>
        </div>
      </div>
    </div>
  )
}
