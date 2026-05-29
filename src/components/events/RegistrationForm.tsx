import { useEffect, useState } from 'react'
import { fetchFromTable, insertIntoTable, updateTable, deleteFromTable } from '@/lib/supabaseHelpers'
import { toast } from 'sonner'

interface Registration {
  id?: string
  name: string
  email: string
  event: string
  created_at?: string
}

export function RegistrationForm() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    event: '',
  })

  // Fetch registrations on mount
  useEffect(() => {
    loadRegistrations()
  }, [])

  const loadRegistrations = async () => {
    try {
      setLoading(true)
      const data = await fetchFromTable<Registration>('registrations')
      setRegistrations(data)
    } catch (error) {
      toast.error('Failed to load registrations')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.event) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      await insertIntoTable<Registration>('registrations', {
        name: formData.name,
        email: formData.email,
        event: formData.event,
      })

      toast.success('Registered successfully!')
      setFormData({ name: '', email: '', event: '' })
      await loadRegistrations()
    } catch (error) {
      toast.error('Registration failed')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteFromTable('registrations', id)
      toast.success('Registration deleted')
      await loadRegistrations()
    } catch (error) {
      toast.error('Failed to delete registration')
      console.error(error)
    }
  }

  return (
    <div className="space-y-6">
      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border p-4">
        <h2 className="text-lg font-semibold">Register for Event</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded border px-3 py-2"
          disabled={loading}
        />

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full rounded border px-3 py-2"
          disabled={loading}
        />

        <select
          value={formData.event}
          onChange={(e) => setFormData({ ...formData, event: e.target.value })}
          className="w-full rounded border px-3 py-2"
          disabled={loading}
        >
          <option value="">Select Event</option>
          <option value="technical">Technical</option>
          <option value="cultural">Cultural</option>
          <option value="sports">Sports</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-amber-600 px-4 py-2 text-white hover:bg-amber-700 disabled:opacity-50"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      {/* Registrations List */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Registrations ({registrations.length})</h2>

        {registrations.length === 0 ? (
          <p className="text-gray-500">No registrations yet</p>
        ) : (
          <div className="space-y-2">
            {registrations.map((reg) => (
              <div
                key={reg.id}
                className="flex items-center justify-between rounded border p-3"
              >
                <div>
                  <p className="font-medium">{reg.name}</p>
                  <p className="text-sm text-gray-600">{reg.email}</p>
                  <p className="text-xs text-gray-500 capitalize">{reg.event}</p>
                </div>
                <button
                  onClick={() => reg.id && handleDelete(reg.id)}
                  disabled={loading}
                  className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
