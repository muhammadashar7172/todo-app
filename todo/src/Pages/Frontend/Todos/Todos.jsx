import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Empty, message } from 'antd'
import { getTodos, deleteTodo as apiDeleteTodo } from '../../../config/api'
import PremiumLoader from '../../../Components/PremiumLoader'

const imgFallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='120'%3E%3Crect fill='%23f0f0f0' width='200' height='120'/%3E%3Ctext x='50%25' y='50%25' fill='%23ccc' text-anchor='middle' dy='.3em' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E"

const ImagePreview = ({ src, onClose }) => {
  if (!src) return null
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "zoom-out", padding: 16
    }}>
      <img src={src} alt="" style={{ maxWidth: "95%", maxHeight: "85%", borderRadius: 12, objectFit: "contain", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }} />
    </div>
  )
}

const Todos = () => {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(() => !!localStorage.getItem('todo_token'))
  const [previewImage, setPreviewImage] = useState(null)
  const navigate = useNavigate()

  const token = localStorage.getItem('todo_token')
  const user = (() => { try { return JSON.parse(localStorage.getItem('todo_user')) } catch { return null } })()

  useEffect(() => {
    if (!token) return
    getTodos()
      .then(res => setTodos(res.data))
      .catch(() => message.error('Failed to load todos'))
      .finally(() => setLoading(false))
  }, [token])

  const handleDelete = async (id) => {
    if (!token) {
      message.error('Please login first')
      navigate('/auth/login')
      return
    }
    try {
      await apiDeleteTodo(id)
      setTodos(prev => prev.filter(t => t._id !== id))
      message.success('Todo deleted')
    } catch (err) {
      if (err.response?.status === 401) {
        message.error('Session expired. Please login again')
        localStorage.removeItem('todo_token')
        localStorage.removeItem('todo_user')
        navigate('/auth/login')
      } else {
        message.error('Failed to delete todo')
      }
    }
  }

  if (!user || !token) {
    return (
      <main className="home-page container py-5 text-center">
        <Empty description="Please login to see your todos" />
        <Button type="primary" onClick={() => navigate("/auth/login")} className="mt-3">Go to Login</Button>
      </main>
    )
  }

  if (loading) {
    return <main className="home-page container py-5 text-center"><PremiumLoader text="Loading Todos" /></main>
  }

  if (todos.length === 0) {
    return <main className="home-page container py-5 text-center"><Empty description="No todos yet. Add one!" /></main>
  }

  return (
    <main className="home-page container py-5" style={{ padding: 'clamp(16px, 4vw, 48px) 16px' }}>
      <h2 className="mb-4" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>My Todos</h2>
      <div className="d-flex flex-column gap-3">
        {todos.map((todo, i) => (
          <div key={todo._id}
            className="d-flex align-items-center gap-4 px-4 py-3"
            style={{
              background: "#000", borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              cursor: "default", position: "relative", overflow: "hidden",
              animation: `fadeInUp 0.5s ease ${i * 0.05}s both`
            }}
          >
            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0, width: 5,
              background: todo.priority === "high" ? "linear-gradient(180deg, #ef4444, #dc2626)" : todo.priority === "medium" ? "linear-gradient(180deg, #facc15, #d97706)" : "linear-gradient(180deg, #22d3ee, #0891b2)",
              boxShadow: todo.priority === "high" ? "0 0 12px rgba(239,68,68,0.4)" : todo.priority === "medium" ? "0 0 12px rgba(250,204,21,0.4)" : "0 0 12px rgba(34,211,238,0.4)"
            }} />
            <div className="d-flex align-items-center justify-content-center" style={{
              width: 56, height: 56, flexShrink: 0, borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.1)", overflow: "hidden", background: "rgba(255,255,255,0.05)"
            }}>
              {todo.image ? (
                <img src={todo.image} alt="" style={{ width: 56, height: 56, objectFit: "cover", cursor: "pointer" }} onClick={() => setPreviewImage(todo.image)} onError={(e) => { e.target.src = imgFallback }} />
              ) : (
                <span style={{ fontSize: 22, fontWeight: 700, color: "rgba(255,255,255,0.4)" }}>{todo.title?.[0]?.toUpperCase() || "T"}</span>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, color: "#fff", fontSize: 'clamp(14px, 3vw, 17px)', textDecoration: todo.completed ? "line-through" : "none", textDecorationColor: "rgba(255,255,255,0.3)" }}>{todo.title}</div>
              {todo.description && (
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, marginTop: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{todo.description}</div>
              )}
            </div>
            <div className="d-flex align-items-center gap-2 flex-shrink-0" style={{ flexWrap: 'wrap' }}>
              <span style={{
                fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, textTransform: "uppercase", letterSpacing: "0.05em",
                background: todo.priority === "high" ? "rgba(239,68,68,0.15)" : todo.priority === "medium" ? "rgba(250,204,21,0.15)" : "rgba(34,211,238,0.15)",
                color: todo.priority === "high" ? "#ef4444" : todo.priority === "medium" ? "#facc15" : "#22d3ee",
                border: `1px solid ${todo.priority === "high" ? "rgba(239,68,68,0.25)" : todo.priority === "medium" ? "rgba(250,204,21,0.25)" : "rgba(34,211,238,0.25)"}`
              }}>
                {todo.priority === "high" ? "High" : todo.priority === "medium" ? "Med" : "Low"}
              </span>
              {todo.dueDate && (
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>{new Date(todo.dueDate).toLocaleDateString()}</span>
              )}
            </div>
            <div className="d-flex gap-2 flex-shrink-0">
              <Button size="small" onClick={() => navigate("/add", { state: { editTodo: todo } })} style={{ borderRadius: 8, padding: "0 12px", fontSize: 12, fontWeight: 600, background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", color: "#818cf8" }}>Edit</Button>
              <Button size="small" danger onClick={() => handleDelete(todo._id)} style={{ borderRadius: 8, padding: "0 12px", fontSize: 12, fontWeight: 600 }}>Del</Button>
            </div>
          </div>
        ))}
      </div>
      <ImagePreview src={previewImage} onClose={() => setPreviewImage(null)} />
    </main>
  )
}

export default Todos
