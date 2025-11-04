import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import { ticketService, Ticket } from '../services/api'
import toast from 'react-hot-toast'

const categories = ['All', 'Concert', 'Sports', 'Theater', 'Conference', 'Festival']

export default function Tickets() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    loadTickets()
  }, [selectedCategory, searchQuery])

  const loadTickets = async () => {
    try {
      setLoading(true)
      const category = selectedCategory === 'All' ? undefined : selectedCategory
      const search = searchQuery || undefined
      const data = await ticketService.getAll(category, search)
      setTickets(data)
    } catch (error) {
      toast.error('Failed to load tickets')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Available Tickets</h1>
        {searchQuery && (
          <p className="text-gray-600">
            Search results for: <span className="font-semibold">"{searchQuery}"</span>
          </p>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Tickets Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No tickets found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tickets.map((ticket) => (
            <Link
              key={ticket.id}
              to={`/tickets/${ticket.id}`}
              className="card group hover:scale-105 transition-transform"
            >
              {ticket.imageUrl && (
                <div className="h-56 bg-gradient-to-br from-primary-400 to-purple-400 overflow-hidden">
                  <img
                    src={ticket.imageUrl}
                    alt={ticket.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold group-hover:text-primary-600 transition-colors flex-1">
                    {ticket.title}
                  </h3>
                  <span className="ml-2 px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                    {ticket.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {ticket.description}
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-primary-600" />
                    {ticket.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaCalendarAlt className="mr-2 text-primary-600" />
                    {new Date(ticket.eventDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-2xl font-bold text-primary-600">
                      ${ticket.price.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {ticket.availableQuantity} tickets left
                    </p>
                  </div>
                  <button className="btn-primary text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

