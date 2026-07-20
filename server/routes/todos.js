const express = require('express')
const Todo = require('../models/Todo')
const auth = require('../middleware/auth')

const router = express.Router()

// GET /api/todos — get logged-in user's todos
router.get('/', auth, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(todos)
  } catch (err) {
    console.error('GET /api/todos error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

// POST /api/todos — create todo
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, dueDate, priority, visibility, completed, image } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' })
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description || '',
      dueDate: dueDate || null,
      priority: priority || 'medium',
      visibility: visibility || 'private',
      completed: completed || false,
      image: image || '',
      user: req.user._id
    })

    res.status(201).json(todo)
  } catch (err) {
    console.error('POST /api/todos error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

// PUT /api/todos/:id — update todo
router.put('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const { title, description, dueDate, priority, visibility, completed, image } = req.body
    const update = {}
    if (title !== undefined) update.title = title
    if (description !== undefined) update.description = description
    if (dueDate !== undefined) update.dueDate = dueDate
    if (priority !== undefined) update.priority = priority
    if (visibility !== undefined) update.visibility = visibility
    if (completed !== undefined) update.completed = completed
    if (image !== undefined) update.image = image

    const updated = await Todo.findByIdAndUpdate(req.params.id, update, { new: true })
    res.json(updated)
  } catch (err) {
    console.error('PUT /api/todos error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE /api/todos/:id — delete todo
router.delete('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await Todo.findByIdAndDelete(req.params.id)
    res.json({ message: 'Todo deleted' })
  } catch (err) {
    console.error('DELETE /api/todos error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
