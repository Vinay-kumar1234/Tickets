import { Link, useNavigate } from 'react-router-dom'
import { FaTicketAlt, FaUser, FaSignOutAlt } from 'react-icons/fa'

export default function Navbar() {
  const navigate = useNavigate()
  const isAuthenticated = localStorage.getItem('userId') !== null
  const userId = localStorage.getItem('userId')

  const handleLogout = () => {
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    navigate('/')
    window.location.reload()
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FaTicketAlt className="text-primary-600 text-2xl" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              TicketHub
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/tickets"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Tickets
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/my-bookings"
                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                >
                  My Bookings
                </Link>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                >
                  Profile
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600 hidden md:block">
                  Welcome, {localStorage.getItem('username')}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  <FaSignOutAlt />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

