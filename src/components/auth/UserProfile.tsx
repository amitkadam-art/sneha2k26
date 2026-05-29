import { useSupabaseAuth } from '@/lib/useSupabaseAuth'
import { toast } from 'sonner'

export function UserProfile() {
  const { user, loading, signOut } = useSupabaseAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Signed out successfully')
    } catch (error) {
      toast.error('Failed to sign out')
    }
  }

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  if (!user) {
    return <p className="text-gray-500">Not logged in</p>
  }

  return (
    <div className="space-y-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
      <div>
        <p className="text-sm font-medium text-blue-900">Email</p>
        <p className="text-blue-700">{user.email}</p>
      </div>

      <div>
        <p className="text-sm font-medium text-blue-900">User ID</p>
        <p className="font-mono text-xs text-blue-600">{user.id}</p>
      </div>

      <div>
        <p className="text-sm font-medium text-blue-900">Member Since</p>
        <p className="text-blue-700">
          {new Date(user.created_at).toLocaleDateString()}
        </p>
      </div>

      <button onClick={handleSignOut} className="w-full rounded border border-blue-300 bg-white px-4 py-2 text-blue-700 hover:bg-blue-50">
        Sign Out
      </button>
    </div>
  )
}
