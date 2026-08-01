import { useState } from 'react'
import { toast } from 'react-hot-toast'

const ROLE_SKILLS = {
  SDE:           ['Java','DSA','React','SQL','System Design','Node.js','Git','Docker'],
  'Frontend Dev':['React','JavaScript','CSS','HTML','TypeScript','Next.js','Git','REST APIs'],
  'Backend Dev': ['Java','Spring Boot','Node.js','SQL','MongoDB','Docker','REST APIs','Microservices'],
  'Data Analyst':['Python','SQL','Excel','Power BI','Statistics','Pandas','Tableau','Machine Learning'],
  DevOps:        ['Linux','Docker','Kubernetes','CI/CD','AWS','Terraform','Git','Python'],
  'ML Engineer': ['Python','Machine Learning','Deep Learning','TensorFlow','SQL','Statistics','Git','Docker'],
  'Full Stack':  ['React','Node.js','Java','SQL','MongoDB','Docker','Git','REST APIs'],
}

export default function SkillRatingForm({ targetRole, onSubmit, loading }) {
  const skills = ROLE_SKILLS[targetRole] || ROLE_SKILLS['SDE']
  const [scores, setScores] = useState(() =>
    Object.fromEntries(skills.map(s => [s, 5]))
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(scores)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-sm text-slate-400 mb-4">
        Rate yourself honestly from <span className="text-white font-semibold">1 (beginner)</span> to <span className="text-white font-semibold">10 (expert)</span>
      </p>
      {skills.map(skill => (
        <div key={skill}>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-semibold text-slate-200 font-mono">{skill}</label>
            <span className="text-brand-400 font-bold text-sm w-6 text-right">{scores[skill]}</span>
          </div>
          <input
            type="range" min={1} max={10} step={1}
            value={scores[skill]}
            onChange={e => setScores(prev => ({ ...prev, [skill]: +e.target.value }))}
            className="w-full h-2 bg-dark-500 rounded-full appearance-none cursor-pointer accent-brand-500"
          />
          <div className="flex justify-between text-[10px] text-slate-600 mt-0.5">
            <span>1</span><span>5</span><span>10</span>
          </div>
        </div>
      ))}
      <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
        {loading ? 'Analyzing...' : '🚀 Submit Assessment'}
      </button>
    </form>
  )
}
