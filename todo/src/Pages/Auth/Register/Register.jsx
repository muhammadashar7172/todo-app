import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input, message } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import { registerUser } from '../../../config/api'

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const validate = () => {
    const errs = {}
    if (!name.trim()) errs.name = 'Name is required'
    else if (name.trim().length < 3) errs.name = 'Name must be at least 3 characters'
    if (!email.trim()) errs.email = 'Email is required'
    else if (!isValidEmail(email.trim())) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (!confirm) errs.confirm = 'Confirm your password'
    else if (password !== confirm) errs.confirm = 'Passwords do not match'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleRegister = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const res = await registerUser({ name: name.trim(), email: email.trim().toLowerCase(), password })
      localStorage.setItem('todo_token', res.data.token)
      localStorage.setItem('todo_user', JSON.stringify(res.data.user))
      window.dispatchEvent(new Event('userChange'))
      message.success('Account created successfully')
      navigate('/')
    } catch (err) {
      message.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleNameChange = (e) => {
    const val = e.target.value
    const words = val.split(' ')
    const cap = words.map(w => {
      if (w.length === 0) return w
      return w.toLocaleUpperCase('en-US')[0] + w.slice(1)
    }).join(' ')
    setName(cap)
    if (errors.name) setErrors(prev => ({ ...prev, name: '' }))
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (errors.email) setErrors(prev => ({ ...prev, email: '' }))
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    if (errors.password) setErrors(prev => ({ ...prev, password: '' }))
  }

  const handleConfirmChange = (e) => {
    setConfirm(e.target.value)
    if (errors.confirm) setErrors(prev => ({ ...prev, confirm: '' }))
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
          <h2 style={{ textAlign: 'center', color: '#1a1a2e', fontWeight: 700, marginBottom: 8, fontSize: 'clamp(22px, 5vw, 28px)' }}>Create Account</h2>
          <p style={{ textAlign: 'center', color: '#8888b0', marginBottom: 30, fontSize: 14 }}>Join us and start organizing</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <Input size="large" prefix={<UserOutlined />} placeholder="Name" value={name} onChange={handleNameChange} onPressEnter={handleRegister} status={errors.name ? 'error' : ''} style={{ textTransform: 'capitalize' }} />
              {errors.name && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.name}</span>}
            </div>
            <div>
              <Input size="large" prefix={<MailOutlined />} placeholder="Email" value={email} onChange={handleEmailChange} onPressEnter={handleRegister} status={errors.email ? 'error' : ''} />
              {errors.email && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.email}</span>}
            </div>
            <div>
              <Input.Password size="large" prefix={<LockOutlined />} placeholder="Password (min 6 characters)" value={password} onChange={handlePasswordChange} onPressEnter={handleRegister} status={errors.password ? 'error' : ''} />
              {errors.password && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.password}</span>}
            </div>
            <div>
              <Input.Password size="large" prefix={<LockOutlined />} placeholder="Confirm Password" value={confirm} onChange={handleConfirmChange} onPressEnter={handleRegister} status={errors.confirm ? 'error' : ''} />
              {errors.confirm && <span style={{ color: '#ff4d4f', fontSize: 12, marginTop: 4, display: 'block' }}>{errors.confirm}</span>}
            </div>

            <Button type="primary" size="large" block onClick={handleRegister} loading={loading}>
              Register
            </Button>

            <p style={{ textAlign: 'center', fontSize: 13, marginTop: 8, color: '#8888b0' }}>
              Already have an account? <Link to="/auth/login" style={{ color: '#667eea' }}>Login</Link>
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Register
