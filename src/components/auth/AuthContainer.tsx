import { useSupabaseAuth } from '@/lib/useSupabaseAuth'
import { UserProfile } from './UserProfile'
import { RegistrationForm } from '@/components/events/RegistrationForm'
import { Button } from '@/components/ui/button'
import { AuthPage } from './AuthPage'

export function AuthContainer() {
  const { user, loading } = useSupabaseAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-center">
          <p className="text-xl font-semibold">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-amber-900">सेहा 2K26</h1>
          <p className="mt-2 text-amber-700">Welcome to the event management dashboard</p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* User Profile */}
          <div className="rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-bold">Your Profile</h2>
            <UserProfile />
          </div>

          {/* Registration Form */}
          <div className="rounded-lg bg-white p-6 shadow-lg">
            <RegistrationForm />
          </div>
        </div>
      </div>
    </div>
  )
}
