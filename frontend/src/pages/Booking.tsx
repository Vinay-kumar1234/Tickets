import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'
import { ticketService, bookingService, Ticket } from '../services/api'
import toast from 'react-hot-toast'

export default function Booking() {
  const { ticketId } = useParams<{ ticketId: string }>()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('Credit Card')
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)

  useEffect(() => {
    if (ticketId) {
      loadTicket()
    }
  }, [ticketId])

  const loadTicket = async () => {
    try {
      const data = await ticketService.getById(Number(ticketId))
      setTicket(data)
    } catch (error) {
      toast.error('Failed to load ticket details')
      navigate('/tickets')
    } finally {
      setLoading(false)
    }
  }

  const handleBooking = async () => {
    const userId = localStorage.getItem('userId')
    if (!userId || !ticket) return

    try {
      setBooking(true)
      await bookingService.create({
        userId: Number(userId),
        ticketId: ticket.id,
        quantity,
        paymentMethod,
      })
      toast.success('Booking confirmed!')
      setTimeout(() => {
        navigate('/my-bookings')
      }, 2000)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create booking')
    } finally {
      setBooking(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!ticket) {
    return null
  }

  const totalPrice = ticket.price * quantity

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Complete Your Booking</h1>

      <div className="card p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">{ticket.title}</h2>
        <div className="space-y-2 text-gray-600">
          <p><strong>Location:</strong> {ticket.location}</p>
          <p>
            <strong>Date:</strong>{' '}
            {new Date(ticket.eventDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          <p><strong>Price per ticket:</strong> ${ticket.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Tickets
          </label>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
            >
              -
            </button>
            <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(ticket.availableQuantity, quantity + 1))}
              disabled={quantity >= ticket.availableQuantity}
              className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
            >
              +
            </button>
            <span className="text-gray-600">
              (Max: {ticket.availableQuantity} available)
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="input-field"
          >
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="PayPal">PayPal</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="border-t pt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium">Subtotal:</span>
            <span className="text-lg">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-2xl font-bold">
            <span>Total:</span>
            <span className="text-primary-600">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handleBooking}
          disabled={booking}
          className="w-full btn-primary text-lg py-3 disabled:opacity-50"
        >
          {booking ? 'Processing...' : 'Confirm Booking'}
        </button>
      </div>
    </div>
  )
}

