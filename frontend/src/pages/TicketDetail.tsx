import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaCalendarAlt, FaTicketAlt } from 'react-icons/fa'
import { ticketService, Ticket } from '../services/api'
import toast from 'react-hot-toast'

export default function TicketDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadTicket()
    }
  }, [id])

  const loadTicket = async () => {
    try {
      const data = await ticketService.getById(Number(id))
      setTicket(data)
    } catch (error) {
      toast.error('Failed to load ticket details')
      navigate('/tickets')
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = () => {
    const userId = localStorage.getItem('userId')
    if (!userId) {
      toast.error('Please login to book tickets')
      navigate('/login')
      return
    }
    navigate(`/booking/${id}`)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Ticket not found</p>
        <Link to="/tickets" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          Back to Tickets
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Link
        to="/tickets"
        className="text-primary-600 hover:text-primary-700 mb-6 inline-block"
      >
        ← Back to Tickets
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div>
          {ticket.imageUrl ? (
            <img
              src={ticket.imageUrl}
              alt={ticket.title}
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gradient-to-br from-primary-400 to-purple-400 rounded-xl flex items-center justify-center">
              <FaTicketAlt className="text-8xl text-white opacity-50" />
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-3">
              {ticket.category}
            </span>
            <h1 className="text-4xl font-bold mb-4">{ticket.title}</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              {ticket.description}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center text-gray-700">
              <FaMapMarkerAlt className="mr-3 text-primary-600 text-xl" />
              <span className="text-lg">{ticket.location}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FaCalendarAlt className="mr-3 text-primary-600 text-xl" />
              <span className="text-lg">
                {new Date(ticket.eventDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>

          {/* Booking Card */}
          <div className="bg-gradient-to-br from-primary-50 to-purple-50 p-6 rounded-xl border-2 border-primary-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600">Price per ticket</p>
                <p className="text-4xl font-bold text-primary-600">
                  ${ticket.price.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Available</p>
                <p className="text-2xl font-bold text-gray-800">
                  {ticket.availableQuantity}
                </p>
              </div>
            </div>
            {ticket.availableQuantity > 0 ? (
              <button
                onClick={handleBookNow}
                className="w-full btn-primary text-lg py-3"
              >
                Book Now
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-gray-300 text-gray-600 font-semibold py-3 rounded-lg cursor-not-allowed"
              >
                Sold Out
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

