import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input, message } from 'antd'
import { MailOutlined, LockOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import { loginUser } from '../../../config/api'

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const validate = () => {
    const errs = {}
    if (!email.trim()) errs.email = 'Email is required'
    else if (!isValidEmail(email.trim())) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleLogin = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const res = await loginUser({ email: email.trim().toLowerCase(), password })
      localStorage.setItem('todo_token', res.data.token)
      localStorage.setItem('todo_user', JSON.stringify(res.data.user))
      window.dispatchEvent(new Event('userChange'))
      message.success('Login successful')
      navigate('/')
    } catch (err) {
      message.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (errors.email) setErrors(prev => ({ ...prev, email: '' }))
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    if (errors.password) setErrors(prev => ({ ...prev, password: '' }))
  }

  return (
    <main className="home-page">
      <section style={{
        minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px 16px'
      }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{
          maxWidth: 420, width: '100%', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
          borderRadius: 24, padding: 'clamp(20px, 5vw, 40px)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ textAlign: 'center', color: '#1a1a2e', fontWeight: 700, marginBottom: 8, fontSize: 'clamp(22px, 5vw, 28px)' }}>Welcome Back</h2>
          <p style={{ textAlign: 'center', color: '#8888b0', marginBottom: 30, fontSize: 14 }}>Sign in to your account</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <Input size="large" prefix={<MailOutlined />} placeholder="Email" value={email} onChange={handleEmailChange} onPressEnter={handleLogin} status={errors.email ? 'error' : ''} />
              {errors.email && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.email}</span>}
            </div>
            <div>
              <Input.Password size="large" prefix={<LockOutlined />} placeholder="Password" value={password} onChange={handlePasswordChange} onPressEnter={handleLogin} status={errors.password ? 'error' : ''} />
              {errors.password && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.password}</span>}
            </div>

            <Button type="primary" size="large" block onClick={handleLogin} loading={loading}>
              Login
            </Button>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginTop: 8 }}>
              <Link to="/auth/forgot-password" style={{ color: '#667eea' }}>Forgot Password?</Link>
              <Link to="/auth/register" style={{ color: '#667eea' }}>Create Account</Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Login
