import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import Sidebar from '../components/Sidebar'
import MetricCard from '../components/MetricCard'
import StudentTable from '../components/StudentTable'
import LoadingSpinner from '../components/LoadingSpinner'
import ModalWrapper from '../components/ModalWrapper'
import { EmployerVerifyCard } from '../components/OtherComponents'
import { PlatformStats } from '../components/OtherComponents'
import { BenchmarkEditor } from '../components/OtherComponents'
import { ResourceManager } from '../components/OtherComponents'
import { adminApi } from '../api/allApis'
import { fmtDate, fmtAmount } from '../utils/utils'

// ── Overview ──────────────────────────────────────────────────
function AdminOverview() {
  const [studentStats, setStudentStats] = useState(null)
  const [paymentStats, setPaymentStats] = useState(null)
  const [employers, setEmployers]       = useState([])

  useEffect(() => {
    Promise.allSettled([
      adminApi.studentStats(),
      adminApi.paymentStats(),
      adminApi.getPendingEmployers(),
    ]).then(([ss, ps, es]) => {
      if (ss.status==='fulfilled') setStudentStats(ss.value.data)
      if (ps.status==='fulfilled') setPaymentStats(ps.value.data)
      if (es.status==='fulfilled') setEmployers(es.value.data)
    })
  }, [])

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="section-title">🔧 Admin Dashboard</h2>
        <p className="section-sub">Platform overview and management</p>
      </div>
      <PlatformStats studentStats={studentStats} paymentStats={paymentStats} />

      {employers.length > 0 && (
        <div className="card">
          <h3 className="font-bold text-white mb-4">⏳ Pending Employer Verifications ({employers.length})</h3>
          <div className="space-y-3">
            {employers.slice(0, 5).map(e => (
              <EmployerVerifyCard
                key={e.id}
                employer={e}
                onVerify={async (id) => {
                  await adminApi.verifyEmployer(id)
                  setEmployers(prev => prev.filter(x => x.id !== id))
                  toast.success('Employer verified!')
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Students ──────────────────────────────────────────────────
function AdminStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    adminApi.getAllStudents().then(r => setStudents(r.data)).finally(() => setLoading(false))
  }, [])

  const handleDelete = async (s) => {
    if (!window.confirm(`Delete ${s.fullName}?`)) return
    await adminApi.deleteStudent(s.id)
    setStudents(prev => prev.filter(x => x.id !== s.id))
    toast.success('Student deleted')
  }

  if (loading) return <LoadingSpinner />
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">🎓 Students ({students.length})</h2>
          <p className="section-sub">All registered students</p>
        </div>
      </div>
      <StudentTable students={students} onDelete={handleDelete} />
    </div>
  )
}

// ── Employers ──────────────────────────────────────────────────
function AdminEmployers() {
  const [employers, setEmployers] = useState([])
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    adminApi.getAllEmployers().then(r => setEmployers(r.data)).finally(() => setLoading(false))
  }, [])

  const verify = async (id) => {
    await adminApi.verifyEmployer(id)
    setEmployers(prev => prev.map(e => e.id === id ? { ...e, isVerified: true } : e))
    toast.success('Employer verified!')
  }

  if (loading) return <LoadingSpinner />
  return (
    <div className="animate-fade-in">
      <h2 className="section-title">🏢 Employers ({employers.length})</h2>
      <p className="section-sub">Manage and verify employer accounts</p>
      <div className="space-y-3 mt-4">
        {employers.map(e => <EmployerVerifyCard key={e.id} employer={e} onVerify={verify} />)}
      </div>
    </div>
  )
}

// ── Skills ────────────────────────────────────────────────────
function AdminSkills() {
  const [skills, setSkills]     = useState([])
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [form, setForm]         = useState({ skillName:'', category:'Backend', resourceUrl:'', level:'Intermediate', estimatedHours:20 })

  useEffect(() => {
    adminApi.getSkills().then(r => setSkills(r.data)).finally(() => setLoading(false))
  }, [])

  const openEdit = (s) => { setEditing(s); setForm({ ...s }); setModal(true) }
  const openNew  = ()  => { setEditing(null); setForm({ skillName:'', category:'Backend', resourceUrl:'', level:'Intermediate', estimatedHours:20 }); setModal(true) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await adminApi.updateSkill(editing.id, form)
        setSkills(prev => prev.map(s => s.id === editing.id ? { ...s, ...form } : s))
        toast.success('Skill updated!')
      } else {
        const { data } = await adminApi.createSkill(form)
        setSkills(prev => [...prev, data])
        toast.success('Skill created!')
      }
      setModal(false)
    } catch { toast.error('Failed to save skill') }
  }

  if (loading) return <LoadingSpinner />
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">🔧 Skills Master ({skills.length})</h2>
          <p className="section-sub">Manage skill catalog and learning resources</p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm">+ Add Skill</button>
      </div>

      <ResourceManager skills={skills} onUpdate={openEdit} />

      <ModalWrapper open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Skill' : 'New Skill'}>
        <form onSubmit={handleSave} className="space-y-3">
          {['skillName','resourceUrl'].map(k => (
            <div key={k}>
              <label className="label">{k === 'skillName' ? 'Skill Name' : 'Resource URL'}</label>
              <input className="input" value={form[k]} onChange={e=>setForm(p=>({...p,[k]:e.target.value}))} required={k==='skillName'} />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))}>
                {['Frontend','Backend','DSA','Database','DevOps','AI/ML','Other'].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Level</label>
              <select className="input" value={form.level} onChange={e=>setForm(p=>({...p,level:e.target.value}))}>
                {['Beginner','Intermediate','Advanced'].map(l=><option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Est. Hours</label>
              <input type="number" className="input" value={form.estimatedHours} onChange={e=>setForm(p=>({...p,estimatedHours:+e.target.value}))} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Save Skill</button>
        </form>
      </ModalWrapper>
    </div>
  )
}

// ── Job Roles ─────────────────────────────────────────────────
function AdminRoles() {
  const [roles, setRoles]     = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]     = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm]       = useState({ roleName:'', description:'', benchmarks:[] })

  useEffect(() => {
    adminApi.getJobRoles().then(r => setRoles(r.data)).finally(() => setLoading(false))
  }, [])

  const openEdit = (r) => { setEditing(r); setForm({ roleName:r.roleName, description:r.description||'', benchmarks:r.benchmarks||[] }); setModal(true) }
  const openNew  = ()  => { setEditing(null); setForm({ roleName:'', description:'', benchmarks:[] }); setModal(true) }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await adminApi.updateJobRole(editing.id, form)
        setRoles(prev => prev.map(r => r.id === editing.id ? { ...r, ...form } : r))
      } else {
        const { data } = await adminApi.createJobRole(form)
        setRoles(prev => [...prev, data])
      }
      toast.success('Job role saved!')
      setModal(false)
    } catch { toast.error('Failed to save job role') }
  }

  if (loading) return <LoadingSpinner />
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">🗂️ Job Roles ({roles.length})</h2>
          <p className="section-sub">Manage benchmark skill requirements per role</p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm">+ Add Role</button>
      </div>
      <div className="space-y-3">
        {roles.map(r => (
          <div key={r.id} className="card-sm flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-bold text-white">{r.roleName}</p>
              <p className="text-xs text-slate-400 mt-0.5">{r.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {r.benchmarks?.slice(0,5).map(b => (
                  <span key={b.skillName} className={b.priority==='Critical'?'badge-red':b.priority==='Moderate'?'badge-yellow':'badge-green'}>
                    {b.skillName} {b.requiredScore}
                  </span>
                ))}
              </div>
            </div>
            <button onClick={() => openEdit(r)} className="btn-ghost text-xs px-3 py-1.5 flex-shrink-0">Edit</button>
          </div>
        ))}
      </div>

      <ModalWrapper open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Job Role' : 'New Job Role'} width="max-w-2xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label">Role Name</label>
            <input className="input" value={form.roleName} onChange={e=>setForm(p=>({...p,roleName:e.target.value}))} required />
          </div>
          <div>
            <label className="label">Description</label>
            <input className="input" value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} />
          </div>
          <div>
            <label className="label mb-2">Benchmarks</label>
            <BenchmarkEditor benchmarks={form.benchmarks} onChange={b=>setForm(p=>({...p,benchmarks:b}))} />
          </div>
          <button type="submit" className="btn-primary w-full">Save Role</button>
        </form>
      </ModalWrapper>
    </div>
  )
}

// ── Payments ──────────────────────────────────────────────────
function AdminPayments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    adminApi.getPayments().then(r => setPayments(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingSpinner />
  const statusColor = s => s==='paid'?'badge-green':s==='failed'?'badge-red':'badge-yellow'

  return (
    <div className="animate-fade-in">
      <h2 className="section-title">💳 Payments ({payments.length})</h2>
      <p className="section-sub">All Razorpay transactions</p>
      <div className="grid grid-cols-3 gap-4 mb-6 mt-4">
        {[
          { label:'Paid',    value: payments.filter(p=>p.status==='paid').length,    icon:'✅', color:'green'  },
          { label:'Failed',  value: payments.filter(p=>p.status==='failed').length,  icon:'❌', color:'red'    },
          { label:'Pending', value: payments.filter(p=>p.status==='created').length, icon:'⏳', color:'yellow' },
        ].map(s => <MetricCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />)}
      </div>
      <div className="overflow-x-auto rounded-xl border border-dark-600">
        <table className="w-full">
          <thead className="bg-dark-700">
            <tr>{['Student ID','Order ID','Amount','Status','Date'].map(h=><th key={h} className="table-head">{h}</th>)}</tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p.id} className="hover:bg-dark-700/50 transition-colors">
                <td className="table-cell font-mono text-xs">{p.studentId}</td>
                <td className="table-cell font-mono text-xs text-slate-500">{p.razorpayOrderId}</td>
                <td className="table-cell font-semibold text-emerald-400">{fmtAmount(p.amount)}</td>
                <td className="table-cell"><span className={statusColor(p.status)}>{p.status}</span></td>
                <td className="table-cell text-xs">{fmtDate(p.paidAt || p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Main AdminDashboard ────────────────────────────────────────
export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-dark-900">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <Routes>
          <Route index            element={<AdminOverview />} />
          <Route path="students"  element={<AdminStudents />} />
          <Route path="employers" element={<AdminEmployers />} />
          <Route path="skills"    element={<AdminSkills />} />
          <Route path="roles"     element={<AdminRoles />} />
          <Route path="payments"  element={<AdminPayments />} />
        </Routes>
      </main>
    </div>
  )
}
