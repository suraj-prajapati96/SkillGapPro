// NotFound.jsx
import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-5xl font-black text-white mb-3">404</h1>
      <p className="text-xl text-slate-400 mb-2">Page Not Found</p>
      <p className="text-slate-500 text-sm mb-8">The page you're looking for doesn't exist or was moved.</p>
      <Link to="/" className="btn-primary text-base px-8 py-3">← Back to Home</Link>
    </div>
  )
}
