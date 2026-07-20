import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Empty } from 'antd'
import { getTodos } from '../../../config/api'

const Dashboard = () => {
  const user = (() => { try { return JSON.parse(localStorage.getItem('todo_user')) } catch { return null } })()
  const token = localStorage.getItem('todo_token')
  const [todoCount, setTodoCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    if (user && token) {
      getTodos()
        .then(res => setTodoCount(res.data.length))
        .catch(() => {})
    }
  }, [user, token])

  if (!user || !token) {
    return (
      <main className="home-page container py-5 text-center">
        <Empty description="Please login to view dashboard" />
        <Button type="primary" onClick={() => navigate("/auth/login")} className="mt-3">Go to Login</Button>
      </main>
    )
  }

  return (
    <main className="home-page">
      <section style={{
        minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", padding: 'clamp(16px, 4vw, 40px)'
      }}>
        <div className="premium-dashboard-card" style={{
          maxWidth: 500, width: "100%", background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)", borderRadius: 24, padding: 'clamp(20px, 5vw, 40px)',
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)", textAlign: "center"
        }}>
          <div className="premium-avatar" style={{
            width: 100, height: 100, borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px", fontSize: 40, color: "#fff", fontWeight: 700,
            boxShadow: "0 8px 25px rgba(102,126,234,0.4)"
          }}>
            {(user.name || user.email || "U")[0].toUpperCase()}
          </div>

          <h2 style={{ color: "#1a1a2e", fontWeight: 700, marginBottom: 4, fontSize: 'clamp(20px, 5vw, 28px)' }}>{user.name || "User"}</h2>
          <p style={{ color: "#8888b0", marginBottom: 30, fontSize: 'clamp(12px, 2.5vw, 14px)', wordBreak: 'break-all' }}>{user.email}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "clamp(10px, 2vw, 14px) clamp(12px, 3vw, 20px)", background: "#f8f9ff", borderRadius: 12 }}>
              <span style={{ color: "#8888b0", fontWeight: 500, fontSize: 'clamp(12px, 2.5vw, 14px)' }}>Total Todos</span>
              <span style={{ color: "#1a1a2e", fontWeight: 600 }}>{todoCount}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", padding: "clamp(10px, 2vw, 14px) clamp(12px, 3vw, 20px)", background: "#f8f9ff", borderRadius: 12, flexWrap: 'wrap', gap: 8 }}>
              <span style={{ color: "#8888b0", fontWeight: 500, fontSize: 'clamp(12px, 2.5vw, 14px)' }}>Member Since</span>
              <span style={{ color: "#1a1a2e", fontWeight: 500, fontSize: 'clamp(12px, 2.5vw, 14px)' }}>
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
                  : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
