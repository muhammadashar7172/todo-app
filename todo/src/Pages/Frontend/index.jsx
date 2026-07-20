import { Routes, Route } from 'react-router-dom'
import Header from '../../Components/Header'
import ProtectedRoute from '../../Components/ProtectedRoute'
import Home from './Home/Home'
import Contact from './Contact/Contact'
import Footer from '../../Components/Footer'
import PageNotFound from '../../Components/PageNotFound'
import Add from './Add/Add'
import Todos from './Todos/Todos'
import Dashboard from './Dashboard/Dashboard'

const Frontend = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/add' element={<ProtectedRoute><Add /></ProtectedRoute>} />
        <Route path='/todos' element={<ProtectedRoute><Todos /></ProtectedRoute>} />
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default Frontend
