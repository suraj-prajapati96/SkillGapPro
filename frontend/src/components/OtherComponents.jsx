// EmployerVerifyCard.jsx
import { fmtDate } from '../utils/utils'
export function EmployerVerifyCard({ employer, onVerify }) {
  return (
    <div className="card-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-white">{employer.companyName}</p>
          <p className="text-xs text-slate-400">{employer.contactName} · {employer.email}</p>
          <p className="text-xs text-slate-500 mt-1">{employer.industry} · {employer.headquarters} · {employer.companySize} employees</p>
          <p className="text-xs text-slate-500">Joined {fmtDate(employer.createdAt)}</p>
        </div>
        <div className="flex flex-col gap-2 items-end">
          {employer.isVerified
            ? <span className="badge-green">✓ Verified</span>
            : <button onClick={() => onVerify(employer.id)} className="btn-primary text-xs px-3 py-1.5">Verify</button>
          }
        </div>
      </div>
    </div>
  )
}

// ShortlistTable.jsx
export function ShortlistTable({ shortlists = [], onStatusUpdate }) {
  const STATUS_OPTIONS = ['Shortlisted','Invite Sent','Accepted','Rejected']
  const statusColor = s => s === 'Accepted' ? 'badge-green' : s === 'Rejected' ? 'badge-red' : s === 'Invite Sent' ? 'badge-yellow' : 'badge-blue'
  return (
    <div className="overflow-x-auto rounded-xl border border-dark-600">
      <table className="w-full">
        <thead className="bg-dark-700">
          <tr>{['Student','Job','Match %','Status','Action'].map(h => <th key={h} className="table-head">{h}</th>)}</tr>
        </thead>
        <tbody>
          {shortlists.map(s => (
            <tr key={s.id} className="hover:bg-dark-700/50 transition-colors">
              <td className="table-cell font-semibold text-white">{s.studentId}</td>
              <td className="table-cell text-xs">{s.jobPostId}</td>
              <td className="table-cell">
                <span className={s.matchPercent >= 80 ? 'text-emerald-400 font-bold' : s.matchPercent >= 60 ? 'text-yellow-400 font-bold' : 'text-red-400 font-bold'}>
                  {s.matchPercent}%
                </span>
              </td>
              <td className="table-cell"><span className={statusColor(s.status)}>{s.status}</span></td>
              <td className="table-cell">
                <select
                  value={s.status}
                  onChange={e => onStatusUpdate(s.id, e.target.value)}
                  className="bg-dark-700 border border-dark-500 text-slate-300 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-brand-500"
                >
                  {STATUS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// JobPostForm.jsx
import { useState } from 'react'
export function JobPostForm({ onSubmit, loading, initial = {} }) {
  const [form, setForm] = useState({
    title: initial.title || '', location: initial.location || '',
    jobType: initial.jobType || 'Internship', stipendOrCTC: initial.stipendOrCTC || '',
    deadline: initial.deadline ? initial.deadline.slice(0,10) : '',
    requiredSkills: initial.requiredSkills || [{ skillName:'', minScore: 7 }],
  })
  const setField = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const addSkill = () => setField('requiredSkills', [...form.requiredSkills, { skillName:'', minScore:7 }])
  const removeSkill = i => setField('requiredSkills', form.requiredSkills.filter((_,j) => j !== i))
  const setSkill = (i, k, v) => setField('requiredSkills', form.requiredSkills.map((s,j) => j===i ? {...s,[k]:v} : s))
  const handleSubmit = e => { e.preventDefault(); onSubmit(form) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Job Title</label><input className="input" value={form.title} onChange={e=>setField('title',e.target.value)} required /></div>
        <div><label className="label">Location</label><input className="input" value={form.location} onChange={e=>setField('location',e.target.value)} required /></div>
        <div>
          <label className="label">Type</label>
          <select className="input" value={form.jobType} onChange={e=>setField('jobType',e.target.value)}>
            <option>Internship</option><option>Full-time</option>
          </select>
        </div>
        <div><label className="label">Stipend / CTC</label><input className="input" placeholder="e.g. 25,000/month" value={form.stipendOrCTC} onChange={e=>setField('stipendOrCTC',e.target.value)} /></div>
        <div className="col-span-2"><label className="label">Deadline</label><input type="date" className="input" value={form.deadline} onChange={e=>setField('deadline',e.target.value)} /></div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label mb-0">Required Skills</label>
          <button type="button" onClick={addSkill} className="text-xs text-brand-400 hover:text-brand-300 font-semibold">+ Add Skill</button>
        </div>
        <div className="space-y-2">
          {form.requiredSkills.map((sk, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input className="input flex-1" placeholder="Skill name" value={sk.skillName} onChange={e=>setSkill(i,'skillName',e.target.value)} />
              <input type="number" min={1} max={10} className="input w-20" value={sk.minScore} onChange={e=>setSkill(i,'minScore',+e.target.value)} />
              <button type="button" onClick={() => removeSkill(i)} className="text-red-400 hover:text-red-300 text-lg leading-none px-1">×</button>
            </div>
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? 'Saving…' : '💼 Post Job'}
      </button>
    </form>
  )
}

// TalentPoolFilter.jsx
export function TalentPoolFilter({ onFilter }) {
  const [filters, setFilters] = useState({ role:'', branch:'', minCgpa:'', jobType:'' })
  const set = (k,v) => setFilters(p => ({ ...p, [k]:v }))
  return (
    <div className="card-sm mb-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="label">Target Role</label>
          <select className="input" value={filters.role} onChange={e=>set('role',e.target.value)}>
            <option value="">All</option>
            {['SDE','Frontend Dev','Backend Dev','Data Analyst','DevOps','ML Engineer','Full Stack'].map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Branch</label>
          <select className="input" value={filters.branch} onChange={e=>set('branch',e.target.value)}>
            <option value="">All</option>
            {['CSE','IT','ECE','Mechanical','Civil'].map(b => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Min CGPA</label>
          <input type="number" className="input" min={0} max={10} step={0.1} placeholder="e.g. 7.5" value={filters.minCgpa} onChange={e=>set('minCgpa',e.target.value)} />
        </div>
        <div>
          <label className="label">Job Type</label>
          <select className="input" value={filters.jobType} onChange={e=>set('jobType',e.target.value)}>
            <option value="">All</option><option>Internship</option><option>Full-time</option>
          </select>
        </div>
      </div>
      <button onClick={() => onFilter(filters)} className="btn-primary mt-3 text-xs">🔍 Filter</button>
    </div>
  )
}

// PlatformStats.jsx
export function PlatformStats({ studentStats, paymentStats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { icon:'🎓', label:'Total Students', value: studentStats?.total || 0, color:'brand' },
        { icon:'⚡', label:'Pro Members',    value: studentStats?.pro   || 0, color:'purple' },
        { icon:'💳', label:'Paid Orders',    value: paymentStats?.paid  || 0, color:'green' },
        { icon:'❌', label:'Failed Payments',value: paymentStats?.failed|| 0, color:'red' },
      ].map(s => (
        <div key={s.label} className={`card text-center`}>
          <p className="text-3xl mb-2">{s.icon}</p>
          <p className="text-2xl font-black text-white">{s.value}</p>
          <p className="text-xs text-slate-400 mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

// HiringAnalytics.jsx
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS2, CategoryScale, LinearScale, BarElement, Tooltip as ChartTooltip, Legend as ChartLegend } from 'chart.js'
ChartJS2.register(CategoryScale, LinearScale, BarElement, ChartTooltip, ChartLegend)

export function HiringAnalytics({ shortlists = [] }) {
  const statusCounts = shortlists.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1; return acc
  }, {})
  const labels = Object.keys(statusCounts)
  const values = Object.values(statusCounts)
  const colors = { Shortlisted:'#567cf9', 'Invite Sent':'#f5c842', Accepted:'#22d3a0', Rejected:'#f75a5a' }
  const data = {
    labels,
    datasets: [{ label:'Count', data:values, backgroundColor: labels.map(l => colors[l]||'#567cf9'), borderRadius:6 }]
  }
  const opts = {
    responsive:true,
    plugins:{ legend:{ display:false }, tooltip:{ backgroundColor:'#111520', borderColor:'#1e2640', borderWidth:1, titleColor:'#e2e8f8', bodyColor:'#94a3b8' } },
    scales:{
      x:{ grid:{ color:'#1e2640' }, ticks:{ color:'#6b7a9e' } },
      y:{ grid:{ color:'#1e2640' }, ticks:{ color:'#6b7a9e', stepSize:1 } },
    }
  }
  if (!shortlists.length) return <div className="text-center py-8 text-slate-500 text-sm">No hiring data yet</div>
  return <Bar data={data} options={opts} />
}

// BenchmarkEditor.jsx
export function BenchmarkEditor({ benchmarks = [], onChange }) {
  const add = () => onChange([...benchmarks, { skillName:'', requiredScore:7, priority:'Moderate' }])
  const remove = i => onChange(benchmarks.filter((_,j) => j!==i))
  const set = (i,k,v) => onChange(benchmarks.map((b,j) => j===i ? {...b,[k]:v} : b))
  return (
    <div className="space-y-2">
      {benchmarks.map((b, i) => (
        <div key={i} className="flex gap-2 items-center">
          <input className="input flex-1" placeholder="Skill" value={b.skillName} onChange={e=>set(i,'skillName',e.target.value)} />
          <input type="number" min={1} max={10} className="input w-16" value={b.requiredScore} onChange={e=>set(i,'requiredScore',+e.target.value)} />
          <select className="input w-32" value={b.priority} onChange={e=>set(i,'priority',e.target.value)}>
            <option>Critical</option><option>Moderate</option><option>Optional</option>
          </select>
          <button type="button" onClick={()=>remove(i)} className="text-red-400 hover:text-red-300 text-xl leading-none">×</button>
        </div>
      ))}
      <button type="button" onClick={add} className="text-xs text-brand-400 hover:text-brand-300 font-semibold mt-1">+ Add Benchmark</button>
    </div>
  )
}

// ResourceManager.jsx
export function ResourceManager({ skills = [], onUpdate }) {
  return (
    <div className="space-y-2">
      {skills.map(s => (
        <div key={s.id} className="card-sm flex items-center justify-between">
          <div>
            <p className="font-semibold text-white text-sm">{s.skillName}</p>
            <p className="text-xs text-slate-400">{s.category} · {s.level} · ~{s.estimatedHours}h</p>
            {s.resourceUrl && <a href={s.resourceUrl} target="_blank" rel="noreferrer" className="text-xs text-brand-400 hover:underline">Resource Link</a>}
          </div>
          <button onClick={() => onUpdate(s)} className="text-xs text-slate-400 hover:text-white btn-ghost px-3 py-1.5">Edit</button>
        </div>
      ))}
    </div>
  )
}
