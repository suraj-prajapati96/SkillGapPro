// RoadmapCard.jsx
import BadgePill from './BadgePill'

export default function RoadmapCard({ skillName, gapValue, priority, resourceUrl, estimatedHours, level }) {
  return (
    <div className="card-sm flex gap-4 items-start hover:border-brand-600/50 transition-all">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
        priority === 'Critical' ? 'bg-red-900/40' : priority === 'Moderate' ? 'bg-yellow-900/40' : 'bg-emerald-900/40'
      }`}>
        {priority === 'Critical' ? '🚨' : priority === 'Moderate' ? '⚠️' : '✅'}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <h4 className="text-sm font-bold text-white">{skillName}</h4>
          <BadgePill label={priority} />
          {level && <span className="badge-blue">{level}</span>}
        </div>
        <p className="text-xs text-slate-400 mb-2">
          Gap: <span className="font-semibold text-white">{gapValue}</span> points
          {estimatedHours && <> · ~<span className="font-semibold text-white">{estimatedHours}h</span> to learn</>}
        </p>
        {resourceUrl && (
          <a href={resourceUrl} target="_blank" rel="noreferrer"
            className="text-xs text-brand-400 hover:text-brand-300 font-semibold underline">
            📚 Start Learning →
          </a>
        )}
      </div>
    </div>
  )
}
