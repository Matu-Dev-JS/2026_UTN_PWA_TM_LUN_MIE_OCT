import React from 'react'
import { Route, Routes } from 'react-router'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen/RegisterScreen'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import ResendVerificationEmailScreen from './Screens/ResendVerificationEmailScreen/ResendVerificationEmailScreen'
import EmailVerifiedScreen from './Screens/EmailVerifiedScreen/EmailVerifiedScreen'
import AuthMiddleware from './Middlewares/AuthMiddleware'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<LoginScreen/>}/>
      <Route path='/login' element={<LoginScreen/>}/>
      <Route path='/register' element={<RegisterScreen/>}/>
      <Route path='/resend-verification-email' element={<ResendVerificationEmailScreen/>}/>
      <Route path='/email-verified/:verification_token' element={<EmailVerifiedScreen/>}/>
      <Route element={<AuthMiddleware/>}>
        <Route path='/home' element={<HomeScreen/>}/>
      </Route>
    </Routes>
  )
}
