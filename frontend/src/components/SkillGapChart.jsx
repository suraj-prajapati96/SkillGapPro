import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS, RadialLinearScale, PointElement,
  LineElement, Filler, Tooltip, Legend
} from 'chart.js'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function SkillGapChart({ skillScores = [] }) {
  if (!skillScores.length) return (
    <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
      No assessment data yet
    </div>
  )

  const labels   = skillScores.map(s => s.skillName)
  const student  = skillScores.map(s => s.studentScore)
  const required = skillScores.map(s => s.industryRequired)

  const data = {
    labels,
    datasets: [
      {
        label: 'Your Level',
        data: student,
        backgroundColor: 'rgba(58,95,240,0.2)',
        borderColor: '#567cf9',
        borderWidth: 2,
        pointBackgroundColor: '#567cf9',
        pointRadius: 4,
      },
      {
        label: 'Industry Required',
        data: required,
        backgroundColor: 'rgba(247,90,90,0.1)',
        borderColor: '#f75a5a',
        borderWidth: 2,
        borderDash: [4, 4],
        pointBackgroundColor: '#f75a5a',
        pointRadius: 3,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        min: 0, max: 10,
        ticks: { stepSize: 2, color: '#6b7a9e', font: { size: 10 } },
        grid:  { color: '#1e2640' },
        pointLabels: { color: '#94a3b8', font: { size: 11, weight: '500' } },
        angleLines: { color: '#1e2640' },
      },
    },
    plugins: {
      legend: { labels: { color: '#94a3b8', font: { size: 12 } } },
      tooltip: {
        backgroundColor: '#111520',
        borderColor: '#1e2640',
        borderWidth: 1,
        titleColor: '#e2e8f8',
        bodyColor: '#94a3b8',
      },
    },
  }

  return <Radar data={data} options={options} />
}
