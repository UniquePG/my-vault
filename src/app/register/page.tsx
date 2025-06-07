import RegisterForm from '@/components/auth/registerForm'
import HomeHeader from '@/components/Homepage/HomeHeader'
import React from 'react'

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Mobile Navigation */}
        <HomeHeader />
        <RegisterForm />
    </div>
  )
}

export default RegisterPage