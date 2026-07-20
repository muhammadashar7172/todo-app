import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
})

// Add token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('todo_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const registerUser = (data) => API.post('/auth/register', data)
export const loginUser = (data) => API.post('/auth/login', data)
export const getMe = () => API.get('/auth/me')

// Todos
export const getTodos = () => API.get('/todos')
export const createTodo = (data) => API.post('/todos', data)
export const updateTodo = (id, data) => API.put(`/todos/${id}`, data)
export const deleteTodo = (id) => API.delete(`/todos/${id}`)

// Contact
export const sendContact = (data) => API.post('/contact', data)

export default API
