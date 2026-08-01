import { Link } from 'react-router-dom'
export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl mb-6">🚫</div>
      <h1 className="text-4xl font-black text-white mb-3">Access Denied</h1>
      <p className="text-slate-400 mb-2">You don't have permission to view this page.</p>
      <p className="text-slate-500 text-sm mb-8">Please sign in with the correct role account.</p>
      <div className="flex gap-4">
        <Link to="/login" className="btn-primary px-6 py-2.5">Sign In</Link>
        <Link to="/"      className="btn-ghost  px-6 py-2.5">Home</Link>
      </div>
    </div>
  )
}
