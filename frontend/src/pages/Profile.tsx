import { useEffect, useState } from 'react'
import { userService, User } from '../services/api'
import toast from 'react-hot-toast'

export default function Profile() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUser()
  }, [])

  const loadUser = async () => {
    const userId = localStorage.getItem('userId')
    if (!userId) return

    try {
      const data = await userService.getUser(Number(userId))
      setUser(data)
    } catch (error) {
      toast.error('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return <div>User not found</div>
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="card p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Username
          </label>
          <p className="text-lg font-semibold">{user.username}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <p className="text-lg">{user.email}</p>
        </div>

        {user.firstName && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <p className="text-lg">{user.firstName}</p>
          </div>
        )}

        {user.lastName && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <p className="text-lg">{user.lastName}</p>
          </div>
        )}

        {user.phoneNumber && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <p className="text-lg">{user.phoneNumber}</p>
          </div>
        )}
      </div>
    </div>
  )
}

