import React from 'react'
import './App.css'
import Signup from './components/signup/Signup'
import { Route, Router, BrowserRouter, Routes } from 'react-router-dom'
import SignIn from './components/signup/Signin'
import Home from './components/home/Home'
import ForgotPassword from './components/signup/ForgotPassword'
import ResetPassword from './components/signup/ResetPassword'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<SignIn />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
