import { useState, useEffect } from 'react'
import { adminApi } from '../api/allApis'
import BadgePill from './BadgePill'
import LoadingSpinner from './LoadingSpinner'

export default function JobRoleExplorer() {
  const [roles, setRoles] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi.getJobRoles().then(r => {
      setRoles(r.data)
      if (r.data.length) setSelected(r.data[0])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="card">
      <h3 className="section-title mb-1">🗂️ Job Role Explorer</h3>
      <p className="section-sub">Industry skill benchmarks per role</p>

      <div className="flex gap-2 flex-wrap mb-5">
        {roles.map(r => (
          <button key={r.id} onClick={() => setSelected(r)}
            className={`text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
              selected?.id === r.id
                ? 'bg-brand-600 border-brand-500 text-white'
                : 'border-dark-500 text-slate-400 hover:text-white hover:border-dark-400'
            }`}>
            {r.roleName}
          </button>
        ))}
      </div>

      {selected && (
        <div className="space-y-3">
          <p className="text-xs text-slate-400 mb-3">{selected.description}</p>
          {selected.benchmarks?.map(b => (
            <div key={b.skillName} className="flex items-center justify-between py-2 border-b border-dark-600 last:border-0">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-200 font-mono">{b.skillName}</span>
                <BadgePill label={b.priority} />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-20 h-1.5 bg-dark-500 rounded-full">
                  <div className="h-full bg-brand-500 rounded-full" style={{ width: `${b.requiredScore * 10}%` }} />
                </div>
                <span className="text-xs font-bold text-brand-400 w-4">{b.requiredScore}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
