import React from 'react'
import { Route, Routes } from 'react-router'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen/RegisterScreen'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import ResendVerificationEmailScreen from './Screens/ResendVerificationEmailScreen/ResendVerificationEmailScreen'
import EmailVerifiedScreen from './Screens/EmailVerifiedScreen/EmailVerifiedScreen'
import ForgotPasswordScreen from './Screens/ForgotPasswordScreen/ForgotPasswordScreen'
import ResetPasswordScreen from './Screens/ResetPasswordScreen/ResetPasswordScreen'
import AuthMiddleware from './Middlewares/AuthMiddleware'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<LoginScreen/>}/>
      <Route path='/login' element={<LoginScreen/>}/>
      <Route path='/register' element={<RegisterScreen/>}/>
      <Route path='/resend-verification-email' element={<ResendVerificationEmailScreen/>}/>
      <Route path='/email-verified/:verification_token' element={<EmailVerifiedScreen/>}/>
      <Route path='/forgot-password' element={<ForgotPasswordScreen/>}/>
      <Route path='/reset-password/:reset_token' element={<ResetPasswordScreen/>}/>
      <Route element={<AuthMiddleware/>}>
        <Route path='/home' element={<HomeScreen/>}/>
      </Route>
    </Routes>
  )
}
