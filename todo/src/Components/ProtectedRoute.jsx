import { useState } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  const [user] = useState(() => {
    try { return JSON.parse(localStorage.getItem('todo_user')) } catch { return null }
  })
  const token = localStorage.getItem('todo_token')

  if (!user || !token) return <Navigate to="/" />
  return children
}

export default ProtectedRoute
