// MetricCard.jsx
export default function MetricCard({ icon, label, value, sub, color = 'brand', trend }) {
  const colors = {
    brand:   'from-brand-600/20 to-brand-900/10 border-brand-700/40 text-brand-400',
    green:   'from-emerald-600/20 to-emerald-900/10 border-emerald-700/40 text-emerald-400',
    yellow:  'from-yellow-600/20 to-yellow-900/10 border-yellow-700/40 text-yellow-400',
    red:     'from-red-600/20 to-red-900/10 border-red-700/40 text-red-400',
    purple:  'from-purple-600/20 to-purple-900/10 border-purple-700/40 text-purple-400',
  }
  return (
    <div className={`card bg-gradient-to-br ${colors[color]} border`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        {trend !== undefined && (
          <span className={`text-xs font-semibold ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className={`text-3xl font-black ${colors[color].split(' ').find(c => c.startsWith('text-'))}`}>{value}</p>
      <p className="text-sm font-semibold text-white mt-1">{label}</p>
      {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
    </div>
  )
}
