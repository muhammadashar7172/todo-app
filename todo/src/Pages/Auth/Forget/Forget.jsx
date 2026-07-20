import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Input, message } from 'antd'
import { MailOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleReset = () => {
    if (!email) {
      message.warning('Please enter your email')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("todo_users") || "[]")
      const found = users.find(u => u.email === email)
      if (!found) {
        message.error('User not found')
      } else {
        message.success('Password reset link sent to your email (check console)')
        console.log(`Password reset for ${email}: Your password is ${found.password}`)
      }
      setLoading(false)
    }, 500)
  }

  return (
    <main className="home-page">
      <section style={{
        minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 20px'
      }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{
          maxWidth: 420, width: '100%', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
          borderRadius: 24, padding: 40, boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ textAlign: 'center', color: '#1a1a2e', fontWeight: 700, marginBottom: 8, fontSize: 28 }}>Reset Password</h2>
          <p style={{ textAlign: 'center', color: '#8888b0', marginBottom: 30, fontSize: 14 }}>Enter your email to receive a reset link</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input size="large" prefix={<MailOutlined />} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} onPressEnter={handleReset} />

            <Button type="primary" size="large" block onClick={handleReset} loading={loading}>
              Send Reset Link
            </Button>

            <p style={{ textAlign: 'center', fontSize: 13, marginTop: 8, color: '#8888b0' }}>
              <Link to="/auth/login" style={{ color: '#667eea' }}>Back to Login</Link>
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default ForgotPassword
