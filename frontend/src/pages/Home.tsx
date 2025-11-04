import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTicketAlt, FaMapMarkerAlt, FaCalendarAlt, FaSearch } from 'react-icons/fa'
import { ticketService, Ticket } from '../services/api'
import toast from 'react-hot-toast'

export default function Home() {
  const [upcomingTickets, setUpcomingTickets] = useState<Ticket[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUpcomingTickets()
  }, [])

  const loadUpcomingTickets = async () => {
    try {
      const tickets = await ticketService.getUpcoming()
      setUpcomingTickets(tickets.slice(0, 6))
    } catch (error) {
      toast.error('Failed to load tickets')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/tickets?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Discover Amazing Events
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Book tickets for concerts, sports, theater, and more. Your next adventure starts here.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for events, concerts, sports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="input-field pl-12 text-lg"
                />
              </div>
              <button onClick={handleSearch} className="btn-primary px-8">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 card">
          <FaTicketAlt className="text-4xl text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
          <p className="text-gray-600">Book your tickets in just a few clicks</p>
        </div>
        <div className="text-center p-6 card">
          <FaMapMarkerAlt className="text-4xl text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Best Venues</h3>
          <p className="text-gray-600">Discover events at top venues worldwide</p>
        </div>
        <div className="text-center p-6 card">
          <FaCalendarAlt className="text-4xl text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Upcoming Events</h3>
          <p className="text-gray-600">Never miss out on your favorite events</p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Upcoming Events</h2>
          <Link to="/tickets" className="text-primary-600 hover:text-primary-700 font-medium">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : upcomingTickets.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No upcoming events available
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/tickets/${ticket.id}`}
                className="card group"
              >
                {ticket.imageUrl && (
                  <div className="h-48 bg-gradient-to-br from-primary-400 to-purple-400 overflow-hidden">
                    <img
                      src={ticket.imageUrl}
                      alt={ticket.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {ticket.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {ticket.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary-600">
                        ${ticket.price.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {ticket.availableQuantity} available
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {ticket.category}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

