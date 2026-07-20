const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const authRoutes = require('./routes/auth')
const todoRoutes = require('./routes/todos')
const contactRoutes = require('./routes/contact')

const app = express()

// Middleware
app.use(cors())
app.use(express.json({ limit: '5mb' }))

// Connect to MongoDB (cached for Vercel)
app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    console.error('DB connection error:', err.message)
    res.status(500).json({ message: 'Database connection failed' })
  }
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/todos', todoRoutes)
app.use('/api/contact', contactRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running' })
})

// Export for Vercel serverless
module.exports = app

// Local dev
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}
