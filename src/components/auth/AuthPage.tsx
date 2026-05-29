import { useState } from 'react'
import { LoginForm } from './LoginForm'
import { SignUpForm } from './SignUpForm'

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-900 to-amber-950 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
        {isLogin ? <LoginForm /> : <SignUpForm />}

        <div className="mt-6 flex items-center justify-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-center text-sm text-amber-600 hover:text-amber-700"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
          </button>
        </div>
      </div>
    </div>
  )
}
