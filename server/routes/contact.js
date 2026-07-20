const express = require('express')
const Contact = require('../models/Contact')

const router = express.Router()

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please fill in all fields' })
    }

    await Contact.create({ name, email, message })
    res.status(201).json({ message: 'Message sent successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
