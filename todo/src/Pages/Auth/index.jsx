import { Route, Routes } from 'react-router-dom'
import Login from './Login/login'
import Register from './Register/Register'
import ForgotPassword from './Forget/Forget'
import PageNotFound from '../../Components/PageNotFound'

const Auth = () => {
    return (
        
            <Routes>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="*" element={<PageNotFound />} />
            </Routes>
    )
}

export default Auth