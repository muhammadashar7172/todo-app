import { useState } from 'react'
import { Button, Input, message } from 'antd'
import { MailOutlined, UserOutlined } from '@ant-design/icons'
import { sendContact } from '../../../config/api'

const { TextArea } = Input

const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!name || !email || !msg) {
      message.warning('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      await sendContact({ name, email, message: msg })
      message.success('Message sent successfully')
      setName('')
      setEmail('')
      setMsg('')
    } catch (err) {
      message.error(err.response?.data?.message || 'Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="home-page" style={{ padding: 'clamp(16px, 4vw, 48px) 16px' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6">
          <h2 className="mb-4" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>Contact Us</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input size="large" prefix={<UserOutlined />} placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input size="large" prefix={<MailOutlined />} placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextArea rows={4} placeholder="Your Message" value={msg} onChange={(e) => setMsg(e.target.value)} />
            <Button type="primary" size="large" block loading={loading} onClick={handleSubmit}>Send Message</Button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
