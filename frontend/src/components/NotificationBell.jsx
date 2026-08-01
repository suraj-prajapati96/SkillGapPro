import { useContext, useState } from 'react'
import { NotificationContext } from '../context/NotificationContext'

export default function NotificationBell() {
  const { notifications, unread, markAllRead } = useContext(NotificationContext)
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => { setOpen(o => !o); if (!open) markAllRead() }}
        className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-dark-700 border border-dark-500 hover:border-brand-500 transition-all"
      >
        <span className="text-base">🔔</span>
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 bg-dark-800 border border-dark-500 rounded-2xl shadow-2xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-dark-600 flex items-center justify-between">
            <p className="text-sm font-semibold text-white">Notifications</p>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white text-lg leading-none">×</button>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-center text-slate-500 text-sm py-8">No notifications yet</p>
            ) : notifications.map(n => (
              <div key={n.id} className="px-4 py-3 border-b border-dark-700 hover:bg-dark-700 transition-colors">
                <p className="text-sm text-slate-300">{n.msg}</p>
                <p className="text-xs text-slate-500 mt-1">{new Date(n.time).toLocaleTimeString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
