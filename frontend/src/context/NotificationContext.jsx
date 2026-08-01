import { createContext, useState, useCallback } from 'react'

export const NotificationContext = createContext({})

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])
  const [unread, setUnread] = useState(0)

  const addNotification = useCallback((msg, type = 'info') => {
    const n = { id: Date.now(), msg, type, read: false, time: new Date() }
    setNotifications(prev => [n, ...prev.slice(0, 19)])
    setUnread(u => u + 1)
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    setUnread(0)
  }, [])

  return (
    <NotificationContext.Provider value={{ notifications, unread, addNotification, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  )
}
