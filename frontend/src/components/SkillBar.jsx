export default function SkillBar({ skillName, studentScore, industryRequired, gapValue, priority, animate = true }) {
  const userPct = Math.min((studentScore / 10) * 100, 100)
  const reqPct  = Math.min((industryRequired / 10) * 100, 100)
  const gapColor = priority === 'Critical' ? '#f75a5a' : priority === 'Moderate' ? '#f5c842' : '#22d3a0'
  const badgeClass = priority === 'Critical' ? 'badge-red' : priority === 'Moderate' ? 'badge-yellow' : 'badge-green'

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-slate-200 font-mono">{skillName}</span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">
            You: <b className="text-brand-400">{studentScore}</b>
          </span>
          <span className="text-xs text-slate-400">
            Need: <b className="text-white">{industryRequired}</b>
          </span>
          <span className={badgeClass}>GAP {gapValue}</span>
        </div>
      </div>
      <div className="relative h-2.5 bg-dark-500 rounded-full overflow-hidden">
        {/* required marker line */}
        <div
          className="absolute top-0 h-full w-0.5 bg-white/30 z-10"
          style={{ left: `${reqPct}%` }}
        />
        {/* user bar */}
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000"
          style={{
            width: animate ? `${userPct}%` : '0%',
            background: `linear-gradient(90deg, #3a5ff0, ${gapColor})`,
            boxShadow: `0 0 8px ${gapColor}55`,
          }}
        />
      </div>
    </div>
  )
}
