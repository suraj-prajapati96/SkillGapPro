// BadgeDisplay.jsx
export default function BadgeDisplay({ isPro, streakCount, readiness, assessmentCount }) {
  const badges = [
    { icon: '🎯', label: 'Assessed',  earned: assessmentCount > 0,  color: 'brand'  },
    { icon: '🔥', label: `${streakCount}d Streak`, earned: streakCount >= 3, color: 'yellow' },
    { icon: '📈', label: '80% Ready', earned: readiness >= 80,       color: 'green'  },
    { icon: '⚡', label: 'Pro Member',earned: isPro,                  color: 'purple' },
    { icon: '🏆', label: 'Top 10%',   earned: readiness >= 90,       color: 'yellow' },
    { icon: '🚀', label: '5 Assessments', earned: assessmentCount >= 5, color: 'brand' },
  ]
  const colors = {
    brand:'bg-brand-900/40 border-brand-700/50 text-brand-400',
    green:'bg-emerald-900/40 border-emerald-700/50 text-emerald-400',
    yellow:'bg-yellow-900/40 border-yellow-700/50 text-yellow-400',
    purple:'bg-purple-900/40 border-purple-700/50 text-purple-400',
  }
  return (
    <div className="card">
      <h3 className="section-title mb-4">🏅 Badges</h3>
      <div className="grid grid-cols-3 gap-3">
        {badges.map(b => (
          <div key={b.label} className={`rounded-xl border p-3 text-center transition-all ${
            b.earned ? colors[b.color] : 'bg-dark-700 border-dark-500 opacity-40'
          }`}>
            <div className="text-2xl mb-1">{b.icon}</div>
            <p className="text-[11px] font-semibold leading-tight">{b.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
